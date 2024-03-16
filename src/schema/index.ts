import { GraphQLTimestamp, buildSchemaSync } from "type-graphql";
import resolvers from "./resolvers";
import checkAuth from "../utils/checkAuth";
import ErrorMiddleware from "../middlewares/error";

export const schema = buildSchemaSync({
  resolvers,
  scalarsMap: [{ type: Date, scalar: GraphQLTimestamp }],
  authChecker: checkAuth,
  globalMiddlewares: [ErrorMiddleware],
});
