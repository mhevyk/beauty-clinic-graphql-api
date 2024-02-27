import "reflect-metadata";
import express from "express";
import { ApolloServer } from "apollo-server-express";
import { GraphQLTimestamp, buildSchema } from "type-graphql";
import resolvers from "./resolvers";
import { PrismaClient } from "@prisma/client";

const PORT = process.env.PORT ?? 4000;
const prisma = new PrismaClient();

const start = async () => {
  const schema = await buildSchema({
    resolvers,
    scalarsMap: [{ type: Date, scalar: GraphQLTimestamp }],
  });

  const server = new ApolloServer({ schema, context: { db: prisma } });
  await server.start();

  const app = express();
  server.applyMiddleware({ app });
  app.listen(PORT, () =>
    console.log(`🚀 GraphQL server ready at http://localhost:${PORT}/graphql`)
  );
};

start()
  .catch((error) => console.log(error))
  .finally(async () => await prisma.$disconnect());
