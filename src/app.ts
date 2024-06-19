import cors from "cors";
import express, { json } from "express";
import morgan from "morgan";
import { authRouter } from "./apps/credentials/infrastructure/routes/credentials.routes";

const app = express();

app.use(morgan("dev"));
app.use(json());
app.use(cors());

app.use("/api", authRouter);

export default app;
