import { ApolloServer, ApolloServerExpressConfig } from "apollo-server-express";
import { schema } from "../schema";
import { getUser } from "../utils/getUser";
import { formatError } from "../utils/formatError";
import { ApolloServerPluginLandingPageLocalDefault } from "apollo-server-core";
import setupExpressServer from "./setupExpressServer";
import { IS_PRODUCTION } from "../constants";

const serverConfig: ApolloServerExpressConfig = {
  schema,
  context: ({ req, res }) => ({ user: getUser(req), res }),
  formatError,
  introspection: true,
  plugins: [ApolloServerPluginLandingPageLocalDefault],
};

export default async function setupApolloServer() {
  const { app, startExpressServer } = setupExpressServer();
  const server = new ApolloServer(serverConfig);
  await server.start();

  server.applyMiddleware({
    app,
    cors: !IS_PRODUCTION
  });
  startExpressServer(server.graphqlPath);
}
