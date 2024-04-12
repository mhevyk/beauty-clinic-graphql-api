import { Request } from "express";
import { TokenService } from "../services/users/token.service";

const tokenService = new TokenService();

export function getUser(req: Request) {
  const authhorizationHeader = req.headers.authorization;

  if (!authhorizationHeader) {
    return null;
  }

  const [tokenType, token] = authhorizationHeader.split(" ");

  if (!token || tokenType !== "Bearer") {
    return null;
  }

  return tokenService.verifyAccessToken(token);
}
