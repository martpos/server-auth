import * as express from "express";

// declare namespace Express {
//   export interface Request {
//     auth: {
//       id: string;
//       email: string;
//       status: "active" | "pending" | "blocked";
//       last_login: Date;
//       blocked: boolean;
//     };
//   }
//   export interface Response {
//     auth: {
//       id: string;
//       email: string;
//       status: "active" | "pending" | "blocked";
//       last_login: Date;
//       blocked: boolean;
//     };
//   }
// }

declare global {
  namespace Express {
    interface Request {
      auth: {
        id: string;
        email: string;
        status: "active" | "pending" | "blocked";
        last_login: Date;
        blocked: boolean;
      };
    }
  }
}
