import { Request, Response } from "express";
import { CredentialsUseCases } from "../../app";

export class Auth {
  constructor(private use: CredentialsUseCases) {}

  public getCredentials = async (req: Request, res: Response) => {
    const {auth} = req
    const creds = await this.use.getCredentials(auth.id)
    return res.status(creds.code).json({
      code : creds.code,
      message : creds.message,
      data : creds.data
    })
  }

  public createCredentials = async (req: Request, res: Response) => {
    const { body } = req;

    const auth = await this.use.createAuth({
      email: body.email,
      password: body.password,
    });

    if (auth.data && auth.code === 200) {
      res.cookie("_Secure-mart-auth.session.token", auth.data);
      res.setHeader("mart-auth.token", auth.data);
    }

    return res.status(auth.code).json({
      code: auth.code,
      message: auth.message,
      token: auth.data,
    });
  };

  public generateExchangeToken = async (req: Request, res: Response) => {
    try {
      const mart_client_id = req.header("mart_client_id");
      const account_mid = req.header("account_mid");

      if (!mart_client_id || !account_mid) {
        return res.status(400).json({
          code: 400,
          message: "Parameters required",
        });
      }

      const data = await this.use.generateExchangeToken(
        account_mid,
        mart_client_id
      );

      if (data.code === 201 && data.data) {
        return res.status(data.code).json({
          code: data.code,
          message: data.message,
          data: data.data,
        });
      }

      return res.status(data.code).json({
        code: data.code,
        message: data.message,
      });
    } catch (error) {
      return res.status(500).json({
        code: 500,
        message: "Internal server error",
      });
    }
  };

  public validateExchangeToken = async (req: Request, res: Response) => {
    try {
      const exchange_token = req.header("exchange_token");
      const mart_client_id = req.header("mart_client_id");
      const mart_secret_key = req.header("mart_secret_key");
      const account_mid = req.header("account_mid");
      const scope = req.header("scope");

      if (
        !exchange_token ||
        !mart_client_id ||
        !mart_secret_key ||
        !account_mid ||
        !scope
      ) {
        return res.status(401).json({
          code: 400,
          message: "Invalid input parameters",
        });
      }

      const data = await this.use.validateExchangeToken(
        exchange_token,
        mart_client_id,
        mart_secret_key,
        account_mid,
        scope
      );

      if (data.code === 201 && data.data) {
        return res.status(data.code).json({
          code: data.code,
          message: data.message,
          token: data.data,
        });
      }

      return res.status(data.code).json({
        code: data.code,
        message: data.message,
      });
    } catch (error) {
      return res.status(500).json({
        code: 500,
        message: "Internal server error",
      });
    }
  };

  public logInCredentials = async (req: Request, res: Response) => {
    const { body } = req;

    const session = await this.use.logIn({
      email: body.email,
      password: body.password,
    });

    if (session.data && session.code === 200) {
      res.setHeader("mart-auth.token", session.data);
    }

    return res.status(session.code).json({
      code: session.code,
      message: session.message,
      token: session.data,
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
