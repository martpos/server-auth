import axios from "axios";

export const accountInstance = axios.create({
  baseURL: process.env.API_ACCOUNT ?? "http://localhost:3014/api/account/v2",
  withCredentials: true,
});
