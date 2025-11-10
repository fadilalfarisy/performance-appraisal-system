import { Request, Response, NextFunction } from "express";
import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import { ResponseError } from "./error";
import { jwtService } from "../services/jwt.service";

export interface AuthRequest extends Request {
  auth?: {
    userId: string;
    role: string;
    department?: string;
  };
}

export const authorization = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization as string;

    if (!authHeader) throw new ResponseError(401, "Unauthorized");

    const token = authHeader.split(" ")[1];
    const auth = jwtService.verifyAccessToken(token);

    req.auth = auth;

    const role = req.auth.role;
    if (role.includes("HEAD DEPARTMENT") || role.includes("SUPERVISOR")) {
      req.auth.department = role.split(" ").pop();
    }

    next();
  } catch (error) {
    next(error);
  }
};
