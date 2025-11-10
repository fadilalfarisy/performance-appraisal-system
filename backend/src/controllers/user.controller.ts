import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import { userService } from "../services/users.service";
import { ResponseError } from "../middleware/error";
import { validateRequestBody } from "../middleware/validation";
import { UserRequest, userSchema } from "../schema/user";

const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await userService.getAllUser();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.id;
    const result = await userService.getUserById(userId);

    if (result.length == 0) {
      throw new ResponseError(404, "User not found");
    }

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = validateRequestBody(userSchema, req.body) as UserRequest;

    const hashedPassword = await bcrypt.hash(user.password as string, 10);
    user.password = hashedPassword;

    const result = await userService.createUser(user);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.id;
    const user = validateRequestBody(userSchema, req.body) as UserRequest;

    if (user.password) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      user.password = hashedPassword;
    } else {
      delete user.password;
    }

    const result = await userService.updateUser(userId, user);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.id;
    const result = await userService.deleteUser(userId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export default {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
