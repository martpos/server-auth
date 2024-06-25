import * as express from "express";

declare global {
  namespace Express {
    interface Request {
      auth: {
        id: string;
        email: string;
        status: "verified" | "pending";
        blocked: boolean;
      };
    }
  }
}
