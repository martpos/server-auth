import cors from "cors";
import express, { json } from "express";
import morgan from "morgan";
import { authRouter } from "./apps";

const app = express();

app.use(morgan("dev"));
app.use(json());
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001", "https://accounts.mart.lat", "https://pos.mart.lat"],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
    allowedHeaders: [
      "X-ACCESS_TOKEN",
      "Access-Control-Allow-Origin",
      "Authorization",
      "Origin",
      "x-requested-with",
      "Content-Type",
      "Content-Range",
      "Content-Disposition",
      "Content-Description",
      "mart-auth.token",
      "mart_client_id",
      "account_mid",
      "mart.exchange_token",
      "mart-exchange-token",
      "mart_secret_key",
      "mart_client_id",
      "account_mid",
      "scope",
      "exchange_token",
    ],
  })
);

app.use("/api", authRouter);

export default app;
