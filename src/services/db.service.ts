import { PrismaClient } from ".prisma/client";
import Container from "typedi";
import { DI_CONTAINER_KEYS } from "../constants";

export class DBService {
  protected readonly db: PrismaClient;

  constructor() {
    this.db = Container.get<PrismaClient>(DI_CONTAINER_KEYS.DATABASE);
  }
}
