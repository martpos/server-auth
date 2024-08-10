import { NextFunction, Request, Response } from "express";
import { JwtPayload } from "../types";
import jwt from "jsonwebtoken";
import { CredentialsModel as model } from "../models";
import "../../../../../types";
import {config} from 'dotenv'

config()

export const VerifyJwtToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization;
    const secret = process.env.SECRET_KEY_TOKEN;


    if (!token || token === null) {
      return res.status(401).json({
        code: 401,
        message: "Authorized denied",
      });
    }

    jwt.verify(
      token,
      secret ?? "secret",
      { algorithms: ["HS256"] },
      async (err, data) => {
        if (err) {
          return res.status(409).json({
            code: 409,
            message: err.message,
          });
        }

        if (data) {
          const jwtData = data as JwtPayload;
          const accoundFound = await model.findOne({ mid: jwtData.id });

          if (
            accoundFound &&
            accoundFound.current_token !== token &&
            accoundFound.current_token !== null
          ) {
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
      }
    );
  } catch (error) {
    console.log(error);
  }
};
