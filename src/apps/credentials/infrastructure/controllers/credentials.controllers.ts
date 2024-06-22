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

    res.cookie("_Secure-mart-auth.session.token", auth.data, {
      sameSite: "none",
      secure: true,
      httpOnly: true,
    });

    res.setHeader("mart-auth.token", auth.data ?? "");

    return res.status(auth.code).json({
      code: auth.code,
      message: auth.message,
    });
  };

  public verifyCredentials = async (req: Request, res: Response) => {
    const { query, auth } = req;

    const account = await this.use.verifyAuth(auth.id, Number(query.code));

    return res.status(account?.code).json({
      code: account?.code,
      message: account?.message,
    });
  };
}
