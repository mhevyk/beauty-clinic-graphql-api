import { Response } from "express";
import { parseTimeSpanToMilliseconds } from "./parseTimeSpanToMilliseconds";
import { IS_PRODUCTION } from "../constants";

export default function sendRefreshToken(res: Response, refreshToken: string) {
  res.cookie(process.env.AUTH_COOKIE_KEY!, refreshToken, {
    httpOnly: true,
    maxAge: parseTimeSpanToMilliseconds(process.env.JWT_REFRESH_EXPIRES_IN!),
    domain: process.env.AUTH_COOKIE_DOMAIN,
    secure: IS_PRODUCTION,
    sameSite: IS_PRODUCTION ? "none" : undefined,
  });
}
