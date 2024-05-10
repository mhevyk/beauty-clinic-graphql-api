import { CookieOptions } from "express";
import { parseTimeSpanToMilliseconds } from "./utils/parseTimeSpanToMilliseconds";

export const ROLES = {
  GUEST: "GUEST",
  USER: "USER",
  ADMIN: "ADMIN",
} as const;

export const DI_CONTAINER_KEYS = {
  DATABASE: "db",
} as const;

export const PHONE_NUMBER_PATTERN = /^\(\d{3}\) \d{3}-\d{4}$/;

export const IS_PRODUCTION = process.env.NODE_ENV === "production";
export const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

export const COOKIE_CONFIG: CookieOptions = {
  httpOnly: true,
  maxAge: parseTimeSpanToMilliseconds(process.env.JWT_REFRESH_EXPIRES_IN!),
  secure: IS_PRODUCTION,
  sameSite: IS_PRODUCTION ? "none" : undefined,
};
