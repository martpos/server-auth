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

    if (auth.data) {
      res.cookie("_Secure-mart-auth.session.token", auth.data, {
        sameSite: "none",
        secure: true,
        httpOnly: true,
      });
      res.setHeader("mart-auth.token", auth.data);
    }

    return res.status(auth.code).json({
      code: auth.code,
      message: auth.message,
    });
  };

  public logInCredentials = async (req: Request, res: Response) => {
    const { body } = req;

    const session = await this.use.logIn({
      email: body.email,
      password: body.password,
    });

    if (session.data) {
      res.cookie("_Secure-mart-auth.session.token", session.data, {
        sameSite: "none",
        secure: true,
        httpOnly: true,
      });
      res.setHeader("mart-auth.token", session.data);
    }

    return res.status(session.code).json({
      code: session.code,
      message: session.message,
    });
  };

  public signOffCredentials = async (req: Request, res: Response) => {
    const { auth } = req;

    const session = await this.use.signOff(auth.id);

    res.cookie("_Secure-mart-auth.session.token", "", {
      expires: new Date(0),
    });

    return res.status(session.code).json({
      code: session.code,
      message: session.message,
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
