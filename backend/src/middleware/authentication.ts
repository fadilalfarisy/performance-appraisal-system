import { Response, NextFunction } from "express";
import { ResponseError } from "./error";
import { AuthRequest } from "./authorization";

export function authentication(roleAccess: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const roleUser = req.auth?.role;
      if (!roleUser || !roleAccess.includes(roleUser))
        throw new ResponseError(403, "Forbidden");

      next();
    } catch (error) {
      next(error);
    }
  };
}
