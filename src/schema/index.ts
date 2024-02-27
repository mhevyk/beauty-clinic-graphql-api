import { GraphQLTimestamp, buildSchemaSync } from "type-graphql";
import resolvers from "./resolvers";

export const schema = buildSchemaSync({
  resolvers,
  scalarsMap: [{ type: Date, scalar: GraphQLTimestamp }],
});
