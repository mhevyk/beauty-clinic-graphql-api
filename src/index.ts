import "reflect-metadata";
import express from "express";
import cors from "cors";
import { ApolloServer, ApolloServerExpressConfig } from "apollo-server-express";
import { PrismaClient } from "@prisma/client";
import { schema } from "./schema";
import { getUser } from "./utils/getUser";
import { formatError } from "./utils/formatError";
import { graphqlUploadExpress } from "graphql-upload-ts";
import Container from "typedi";
import { DI_CONTAINER_KEYS, IS_PRODUCTION } from "./constants";

const PORT = process.env.PORT ?? 4000;
const prisma = new PrismaClient();

Container.set(DI_CONTAINER_KEYS.DATABASE, prisma);

const serverConfig: ApolloServerExpressConfig = {
  schema,
  context: ({ req }) => ({ user: getUser(req) }),
  formatError,
  introspection: IS_PRODUCTION,
};

const start = async () => {
  const server = new ApolloServer(serverConfig);
  await server.start();

  const app = express();
  if (IS_PRODUCTION) {
    app.use(cors({ origin: process.env.CLIENT_URL }));
  }

  app.use(graphqlUploadExpress());

  server.applyMiddleware({ app, cors: IS_PRODUCTION ? false : undefined });
  app.listen(PORT, () =>
    console.log(
      `🚀 GraphQL server ready at http://localhost:${PORT}${server.graphqlPath}`
    )
  );
};

start()
  .catch((error) => console.log(error))
  .finally(async () => await prisma.$disconnect());
