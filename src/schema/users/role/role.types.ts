import { ROLES } from "../../../constants";

export type UserRole = (typeof ROLES)[keyof typeof ROLES];
