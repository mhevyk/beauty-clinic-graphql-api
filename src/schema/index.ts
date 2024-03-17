import { buildSchemaSync } from "type-graphql";
import resolvers from "./resolvers";
import checkAuth from "../utils/checkAuth";
import ErrorMiddleware from "../middlewares/error";
import { GraphQLUpload, Upload } from "graphql-upload-ts";

export const schema = buildSchemaSync({
  resolvers,
  scalarsMap: [{ type: Upload, scalar: GraphQLUpload }],
  authChecker: checkAuth,
  globalMiddlewares: [ErrorMiddleware],
});
