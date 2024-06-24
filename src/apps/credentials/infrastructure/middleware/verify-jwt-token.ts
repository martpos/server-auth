import { NextFunction, Request, Response } from "express";
import { JwtPayload } from "../types";
import jwt from "jsonwebtoken";
import { CredentialsModel as model } from "../models";

export const VerifyJwtToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.header("mart-auth.token");

  if (!token) {
    return res.status(401).json({
      code: 401,
      message: "Authorized denied",
    });
  }

  jwt.verify(token, "secret", { algorithms: ["HS256"] }, async (err, data) => {
    if (err) {
      return res.status(409).json({
        code: 409,
        message: err.message,
      });
    }

    if (data) {
      const jwtData = data as JwtPayload;
      const accoundFound = await model.findOne({ mid: jwtData.id });

      if (accoundFound && accoundFound?.current_token !== token) {
        return res.status(403).json({
          code: 403,
          message: "Session has expired",
        });
      }

      req.auth = {
        id: jwtData.id,
        email: jwtData.email,
        status: jwtData.status,
        blocked: jwtData.blocked,
      };

      next();
    }
  });
};
