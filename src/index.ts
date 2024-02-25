import "reflect-metadata";
import express from "express";
import { ApolloServer } from "apollo-server-express";
import EventResolver from "./resolver";
import { GraphQLTimestamp, buildSchema } from "type-graphql";

const PORT = process.env.PORT ?? 4000;

const bootstrap = async () => {
  const schema = await buildSchema({
    resolvers: [EventResolver],
    scalarsMap: [{ type: Date, scalar: GraphQLTimestamp }],
  });
  const server = new ApolloServer({ schema });
  await server.start();

  const app = express();
  server.applyMiddleware({ app });
  app.listen(PORT, () =>
    console.log(`🚀 GraphQL server ready at http://localhost:${PORT}/graphql`)
  );
};

bootstrap().catch((error) => console.log(error));
