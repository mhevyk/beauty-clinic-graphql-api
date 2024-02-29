import { Request } from "express";
import jwt from "jsonwebtoken";

function getTokenPayload(token: string) {
  return jwt.verify(token, "SECRET");
}

export function getUserId(req: Request) {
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
