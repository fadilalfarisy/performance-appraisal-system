import jwt from "jsonwebtoken";
import { ResponseError } from "../middleware/error";

interface DecodedAccessToken {
  userId: string;
  role: string;
}

interface DecodedRefreshToken {
  userId: string;
}

const createAccessToken = ({
  userId,
  role,
}: {
  userId: string;
  role: string;
}) => {
  return jwt.sign({ userId, role }, process.env.ACCESS_TOKEN as string, {
    expiresIn: process.env.MAX_AGE_ACCESS,
  });
};

const createRefreshToken = ({ userId }: { userId: string }) => {
  return jwt.sign({ userId }, process.env.REFRESH_TOKEN as string, {
    expiresIn: process.env.MAX_AGE_REFRESH,
  });
};

const verifyAccessToken = (token: string) => {
  try {
    return jwt.verify(
      token,
      process.env.ACCESS_TOKEN as string
    ) as DecodedAccessToken;
  } catch (error) {
    throw new ResponseError(401, "Unauthorized");
  }
};

const verifyRefreshToken = (token: string) => {
  try {
    return jwt.verify(
      token,
      process.env.REFRESH_TOKEN as string
    ) as DecodedRefreshToken;
  } catch (error) {
    throw new ResponseError(401, "Unauthorized");
  }
};

export const jwtService = {
  createAccessToken,
  createRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
