import { Request, Response, NextFunction } from "express";

export class ResponseError extends Error {
  public readonly status: number;
  constructor(status: number, message: any) {
    super(message);
    this.status = status;
  }
}

export const errorHandling = (
  error: Error | ResponseError | any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error({
    name: error.name,
    message: error.message,
    stack: error.stack,
  });

  if (error instanceof ResponseError) {
    const { status, message } = error;
    res.status(status).json({
      error: message,
    });
  } else {
    res.status(500).json({
      error: "Internal Server Error",
      message:
        process.env.NODE_ENV === "development"
          ? error.message
          : "Something went wrong",
    });
  }
};
