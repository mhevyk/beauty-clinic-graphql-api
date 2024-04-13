import { Response } from "express";
import { COOKIE_CONFIG } from "../constants";

export default function sendRefreshToken(res: Response, refreshToken: string) {
  res.cookie(process.env.AUTH_COOKIE_KEY!, refreshToken, COOKIE_CONFIG);
}
