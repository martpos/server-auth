import { Request, Response } from "express";
import { CredentialsUseCases } from "../../app";

export class Auth {
  constructor(private use: CredentialsUseCases) {}

  public createCredentials = async (req: Request, res: Response) => {
    const { body } = req;

    const auth = await this.use.createAuth({
      email: body.email,
      password: body.password,
    });

    return res.status(auth?.code).json({
      code: auth?.code,
      message: auth?.message,
      credentials: auth.data
        ? {
            id: auth.data?.mid,
            email: auth.data?.email,
            status: auth.data?.status,
            last_login: auth.data?.last_login,
            blocked: auth.data?.blocked,
          }
        : null,
    });
  };

  public verifyCredentials = async (req: Request, res: Response) => {
    const { body } = req;
    const auth = await this.use.verifyAuth(body.mid, body.code);

    return res.status(auth?.code).json({
      code: auth?.code,
      message: auth?.message,
      credentials: auth.data
        ? {
            id: auth.data?.mid,
            email: auth.data?.email,
            status: auth.data?.status,
            last_login: auth.data?.last_login,
            blocked: auth.data?.blocked,
          }
        : null,
    });
  };
}
