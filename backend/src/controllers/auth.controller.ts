import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import { auth } from "../services/auth.service";
import { ResponseError } from "../middleware/error";
import { validateRequestBody } from "../middleware/validation";
import { LoginRequest, loginSchema } from "../schema/auth";
import { jwtService } from "../services/jwt.service";
import { userService } from "../services/users.service";

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = validateRequestBody(loginSchema, req.body) as LoginRequest;

    const [result] = await auth.login(user.username);
    if (!result)
      throw new ResponseError(404, "Username or password is incorrect");

    const matchPassword = await bcrypt.compare(
      user.password,
      result.password as string
    );
    if (!matchPassword)
      throw new ResponseError(404, "Username or password is incorrect");

    const accessToken = jwtService.createAccessToken({
      userId: result.id as string,
      role: result.role as string,
    });

    const refreshToken = jwtService.createRefreshToken({
      userId: result.id as string,
    });

    res.cookie("token", refreshToken, {
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), //1d
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      // secure: process.env.NODE_ENV == "production",
    });

    res.status(200).json({
      username: result.username,
      role: result.role,
      token: accessToken,
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.clearCookie("token", { path: "/" });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const checkRefreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies.token;
    if (!token) throw new ResponseError(400, "Cookie token is missing");

    const decoded = jwtService.verifyRefreshToken(token);

    const [user] = await userService.getUserById(decoded.userId);

    const accessToken = jwtService.createAccessToken({
      userId: user.id as string,
      role: user.role as string,
    });

    res.status(200).json({ token: accessToken });
  } catch (error) {
    next(error);
  }
};

export const authController = { login, logout, checkRefreshToken };
