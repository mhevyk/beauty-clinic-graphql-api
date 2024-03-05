import { Request } from "express";
import jwt from "jsonwebtoken";

function getTokenPayload(token: string) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!);
  } catch (error) {
    return null;
  }
}

export function getUser(req: Request) {
  const authhorizationHeader = req.headers.authorization;

  if (!authhorizationHeader) {
    return null;
  }

  const token = authhorizationHeader.split(" ")[1];

  if (!token) {
    return null;
  }

  return getTokenPayload(token);
}
