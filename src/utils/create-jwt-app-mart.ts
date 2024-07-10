import jwt from "jsonwebtoken";

interface JwtPayload {
  image: string;
  id: string;
  name: string;
  email: string;
}

export function CreateAccessTokenForMapps(
  payload: JwtPayload,
  secret: string
): Promise<string | undefined> {
  return new Promise((resolve, reject) => {
    jwt.sign(payload, secret, { expiresIn: "30d" }, (err, token) => {
      if (err) reject(err);
      resolve(token);
    });
  });
}
