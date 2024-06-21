import app from "./app";
import { blue, white, yellow } from "colors";
import { ConnectionDB } from "./config/database";
import "../types";

export const PORT = 4203;

const log = console.log;
const warn = console.warn;
const error = console.error;

const startServer = (port: number) => {
  app
    .listen(port, () => {
      log(``);
      log(white("Mart Auth").bold);
      log(blue(`Server running on port ${port}`));
      log("[LOCAL]" + `  http://localhost:${port}`);
    })
    .on("error", (err: any) => {
      if (err?.code === "EADDRINUSE") {
        log("");
        warn(`[${yellow("WARNING")}] ` + `Port ${port} is already in use.`);
        startServer(port + 1);
      } else {
        error("Error starting server:", err);
      }
    });
};

ConnectionDB();

startServer(PORT as number);
