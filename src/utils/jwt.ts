import jwt from "jsonwebtoken";
import { JwtPayload } from "../apps/credentials/infrastructure/types";

export function CreateAccessToken(
  payload: JwtPayload
): Promise<string | undefined> {
  return new Promise((resolve, reject) => {
    jwt.sign(payload, "secret", { expiresIn: "30d" }, (err, token) => {
      if (err) reject(err);
      resolve(token);
    });
  });
}
