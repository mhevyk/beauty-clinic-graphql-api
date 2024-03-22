import "module-alias/register";
import "reflect-metadata";
import express from "express";
import { ApolloServer, ApolloServerExpressConfig } from "apollo-server-express";
import { PrismaClient } from "@prisma/client";
import { schema } from "./schema";
import { getUser } from "./utils/getUser";
import { formatError } from "./utils/formatError";
import { graphqlUploadExpress } from "graphql-upload-ts";
import Container from "typedi";
import { DI_CONTAINER_KEYS } from "./constants";

const PORT = process.env.PORT ?? 4000;
const prisma = new PrismaClient();

Container.set(DI_CONTAINER_KEYS.DATABASE, prisma);

const serverConfig: ApolloServerExpressConfig = {
  schema,
  context: ({ req }) => ({ db: prisma, user: getUser(req) }),
  formatError,
};

const start = async () => {
  const server = new ApolloServer(serverConfig);
  await server.start();

  const app = express();

  app.use(graphqlUploadExpress());

  server.applyMiddleware({ app });
  app.listen(PORT, () =>
    console.log(
      `🚀 GraphQL server ready at http://localhost:${PORT}${server.graphqlPath}`
    )
  );
};

start()
  .catch((error) => console.log(error))
  .finally(async () => await prisma.$disconnect());
