import axios from "axios";
import { config } from "dotenv";

config();

export const accountInstance = axios.create({
  baseURL:
    process.env.MART_SERVER_ACCOUNT ?? "http://localhost:3014/api/account/v2",
  withCredentials: true,
});
