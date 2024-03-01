import { AuthChecker } from "type-graphql";
import { ServerContext } from "../../types/types";

// NOTE: roles are passed to @Authorized decorator
const checkAuth: AuthChecker<ServerContext> = async ({ context }, roles) => {
  const user = context.user;

  if (user === null) {
    return false;
  }

  return roles.some((role) => role === user.role);
};

export default checkAuth;
