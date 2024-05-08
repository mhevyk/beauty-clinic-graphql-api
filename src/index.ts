import "reflect-metadata";
import setupApolloServer from "./config/setupApolloServer";
import { PrismaClient } from "@prisma/client";
import Container from "typedi";
import { DI_CONTAINER_KEYS } from "./constants";

const prisma = new PrismaClient();

Container.set<PrismaClient>(DI_CONTAINER_KEYS.DATABASE, prisma);

// TODO: think of replacing it
process.env.TZ = "Europe/Kyiv";

const start = async () => {
  await setupApolloServer();
};

start();
