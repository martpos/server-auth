import { NextFunction, Request, Response } from "express";
import { JwtPayload } from "../types";
import jwt from "jsonwebtoken";

export const VerifyJwtToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.header("mart-auth.token");

  console.log(token);

  if (!token) {
    return res.status(401).json({
      code: 401,
      message: "Authorized denied",
    });
  }

  jwt.verify(token, "secret", { algorithms: ["HS256"] }, (err, data) => {
    if (err) {
      return res.status(409).json({
        code: 409,
        message: err.message,
      });
    }

    if (data) {
      const jwtData = data as JwtPayload;
      req.auth = {
        id: jwtData.id,
        email: jwtData.email,
        status: jwtData.status,
        last_login: jwtData.last_login,
        blocked: jwtData.blocked,
      };

      next();
    }
  });
};
