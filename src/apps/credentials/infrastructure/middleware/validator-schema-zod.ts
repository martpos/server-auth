import { NextFunction, Request, Response } from "express";
import { AnyZodObject, ZodError } from "zod";

export const schemaValidatorZod =
  (schema: AnyZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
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
