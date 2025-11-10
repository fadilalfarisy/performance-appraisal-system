import { Request } from "express";
import { AnyZodObject, ZodError } from "zod";
import { ResponseError } from "./error";

export function validateRequestBody(schema: AnyZodObject, req: Request) {
  try {
    const value = schema.parse(req);
    return value;
  } catch (error) {
    if (error instanceof ZodError) {
      console.log(error.message);
      throw new ResponseError(400, error.message);
    } else {
      throw new ResponseError(400, "Some fields contain invalid input");
    }
  }
}
