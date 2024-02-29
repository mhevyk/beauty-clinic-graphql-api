import { AuthChecker } from "type-graphql";
import { ServerContext } from "../../types/types";

// TODO: complete auth checker
const checkAuth: AuthChecker<ServerContext> = ({ context }, roles) => {
  return context.userId !== null;
};

export default checkAuth;
