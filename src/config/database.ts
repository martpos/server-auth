import { connect } from "mongoose";
import { config } from "dotenv";
import { green, red } from "colors";

config();

const { URL_MONGO_DB_ATLAS, DEVELOMENT } = process.env;

let db =
  DEVELOMENT === "true"
    ? "mongodb://127.0.0.1:27017/mart-mvp"
    : URL_MONGO_DB_ATLAS!;

export const ConnectionDB = async () => {
  try {
    await connect(db);
    console.log(green(`[${DEVELOMENT ? "DB LOCAL" : "DB"}] connected`));
    console.log("");
  } catch (error: any) {
    console.log(red("● Disconnected to db"), error.message);
  }
};
