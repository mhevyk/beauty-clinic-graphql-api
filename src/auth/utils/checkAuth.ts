import { AuthChecker } from "type-graphql";
import { ServerContext } from "../../types/types";

// NOTE: roles are passed to @Authorized decorator
const checkAuth: AuthChecker<ServerContext> = async ({ context }, roles) => {
  if (roles.length === 0) {
    return context.user !== null;
  }

  const isValidRole = roles.some((role) => role === context.user.role);
  return isValidRole;
};

export default checkAuth;
