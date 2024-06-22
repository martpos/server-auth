import { NextFunction, Request, Response } from "express";
import { AnyZodObject, ZodError } from "zod";

export const schemaValidatorZod =
  (
    schema: AnyZodObject,
    config?: {
      object?: "body" | "query";
    }
  ) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      let object;
      if (config && config.object) {
        switch (config.object) {
          case "body":
            object = req.body;
            break;
          case "query":
            object = { ...req.query, code: Number(req.query.code) };
            break;
          default:
            object = req.body;
        }
      } else {
        object = req.body;
      }

      schema.parse(object);
      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessage = error.issues[0].message;
        return res.status(400).json({
          code: 400,
          message: errorMessage,
        });
      }
      return res
        .status(500)
        .json({ code: 500, message: "Internal Server Error" });
    }
  };
