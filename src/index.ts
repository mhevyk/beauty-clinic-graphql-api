import "reflect-metadata";
import express from "express";
import { ApolloServer } from "apollo-server-express";
import { PrismaClient } from "@prisma/client";
import { schema } from "./schema";
import { getUser } from "./auth/utils/getUser";

const PORT = process.env.PORT ?? 4000;
const prisma = new PrismaClient();

const start = async () => {
  const server = new ApolloServer({
    schema,
    context: ({ req }) => ({ db: prisma, user: getUser(req) }),
  });
  await server.start();

  const app = express();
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
