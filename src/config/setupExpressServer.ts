import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { TokenService } from "../services/users/token.service";
import { graphqlUploadExpress } from "graphql-upload-ts";
import Container from "typedi";
import { PrismaClient } from "@prisma/client";
import { DI_CONTAINER_KEYS, IS_PRODUCTION } from "../constants";
import sendRefreshToken from "../utils/sendRefreshToken";

const PORT = process.env.PORT ?? 4000;

const tokenService = new TokenService();

export default function setupExpressServer() {
  const app = express();

  app.use(cookieParser());
  app.use(graphqlUploadExpress());

  // if (IS_PRODUCTION) {
  app.use(
    cors({
      origin: [
        process.env.CLIENT_URL!,
        process.env.DEVELOPMENT_CLIENT_URL!,
        process.env.DEVELOPMENT_PREVIEW_URL!,
        process.env.APOLLO_DEV_SERVER_URL!,
      ],
      credentials: true,
    })
  );
  // }

  app.post("/refresh_token", async (req, res) => {
    const refreshToken = req.cookies[process.env.AUTH_COOKIE_KEY!];

    const badResponse = {
      ok: false,
      accessToken: null,
    };

    if (!refreshToken) {
      return res.status(401).json(badResponse);
    }

    const userPayload = tokenService.verifyRefreshToken(refreshToken);

    if (!userPayload) {
      return res.status(401).json(badResponse);
    }

    const db = Container.get<PrismaClient>(DI_CONTAINER_KEYS.DATABASE);

    const user = await db.user.findUnique({
      where: { id: userPayload.userId },
    });

    if (!user) {
      return res.status(401).json(badResponse);
    }

    if (user.tokenVersion !== userPayload.tokenVersion) {
      return res.status(401).json(badResponse);
    }

    sendRefreshToken(res, tokenService.createRefreshToken(user));

    res
      .status(200)
      .json({ ok: true, accessToken: tokenService.createAccessToken(user) });
  });

  const startExpressServer = (graphqlPath: string) => {
    app.listen(PORT, () =>
      console.log(
        `🚀 GraphQL server ready at http://localhost:${PORT}${graphqlPath}`
      )
    );
  };

  return { app, startExpressServer };
}
