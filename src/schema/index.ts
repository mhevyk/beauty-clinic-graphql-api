import { GraphQLTimestamp, buildSchemaSync } from "type-graphql";
import resolvers from "./resolvers";
import checkAuth from "../utils/checkAuth";

export const schema = buildSchemaSync({
  resolvers,
  scalarsMap: [{ type: Date, scalar: GraphQLTimestamp }],
  authChecker: checkAuth,
});
