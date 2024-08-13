import { mid as mmid } from "@mart-dev/id";
import bcrypt from "bcrypt";
import {
  CreateAccessToken,
  CreateAccessTokenForMapps,
} from "../../../../utils";
import {
  CreateAuthInput,
  CredentialsEntity,
  CredentialsRepository,
  LogInAuthInput,
  ResponseCredentials,
} from "../../domain";
import { mart_apps } from "../data";
import { CredentialsModel as model } from "../models";
import { getAccountService } from "../services";

export class CredentialsMongo implements CredentialsRepository {
  async getCredentials(mid: string): Promise<ResponseCredentials<any | null>> {
    try {
      const creds = await model.findOne(
        { mid },
        { mid: 1, blocked: 1, email: 1, last_login: 1, status: 1, _id: 0 }
      );

      if (!creds) {
        return {
          code: 404,
          message: "Account not found",
        };
      }

      const token = await CreateAccessToken({
        id: creds.mid,
        email: creds.email,
        status: creds.status as any,
        blocked: creds.blocked,
      });

      return {
        code: 200,
        message: "Information returned",
        data: {
          account: creds,
          token,
        },
      };
    } catch (error) {
      return {
        code: 500,
        message: "",
      };
    }
  }

  async validateExchangeToken(
    exchange_token: string,
    mart_client_id: string,
    mart_secret_key: string,
    account_mid: string,
    scope: string
  ): Promise<ResponseCredentials<string | null>> {
    try {
      if (
        !exchange_token ||
        !mart_client_id ||
        !mart_secret_key ||
        !account_mid ||
        !scope
      ) {
        return {
          code: 400,
          message: "Invalid input parameters",
        };
      }

      const app = mart_apps.find(
        (app) =>
          app.mart_client_id === mart_client_id &&
          app.mart_secret_key === mart_secret_key
      );

      if (!app) {
        return {
          code: 404,
          message: "App not authorized for Mart",
        };
      }

      const account = await model.findOne(
        {
          mid: account_mid,
        },
        { token_exchange: 1, current_token: 1, mid: 1, email: 1 }
      );

      if (!account) {
        return {
          code: 404,
          message: "Account not found",
        };
      }

      if (account.token_exchange.value !== exchange_token) {
        return {
          code: 401,
          message: "Invalid exchange token",
        };
      }

      const currentDate = new Date();
      const expirationDate = account.token_exchange.expire_at;

      if (currentDate > expirationDate) {
        return {
          code: 410,
          message: "Exchange token has already expired",
        };
      }

      const data = await getAccountService(account.current_token);

      if (!data) {
        return {
          code: 404,
          message: "An error occurred while obtaining the information",
        };
      }

      const token_jwt = await CreateAccessTokenForMapps(
        {
          id: account.mid,
          email: account.email,
          image: data.image,
          name: data.name,
        },
        app.mart_secret_key
      );

      if (!token_jwt) {
        return {
          code: 404,
          message: "An error occurred while creating the token",
        };
      }

      return {
        code: 201,
        message: "The token has been created",
        data: token_jwt,
      };
    } catch (error) {
      return {
        code: 500,
        message: "Internal Server Error",
      };
    }
  }
  async generateExchangeToken(
    mid: string,
    mart_client_id: string
  ): Promise<ResponseCredentials<string | null>> {
    if (!mid || !mart_client_id) {
      return {
        code: 400,
        message: "Invalid input parameters",
      };
    }

    const app = mart_apps.find((app) => app.mart_client_id === mart_client_id);
    if (!app) {
      return {
        code: 404,
        message: "App not authorized",
      };
    }

    try {
      const account = await model.findOne({ mid });
      if (!account) {
        return {
          code: 404,
          message: "Account not found",
        };
      }

      const new_token = {
        token_exchange: {
          expire_at: new Date(Date.now() + 5 * 60 * 1000),
          value: mmid({
            prefix: "token-exchange",
            charactersSet: "numbers",
            length: 32,
          }),
        },
      };

      const generated_token = await model.findOneAndUpdate({ mid }, new_token, {
        new: true,
      });

      return {
        code: 201,
        message: "New exchange token was successfully generated",
        data: generated_token?.token_exchange.value,
      };
    } catch (error) {
      console.error("Error generating exchange token:", error);
      return {
        code: 500,
        message: "Internal server error",
      };
    }
  }

  async signOff(
    mid: string
  ): Promise<ResponseCredentials<CredentialsEntity | null>> {
    const accountFound = await model.findOne({ mid });

    if (!accountFound) {
      return {
        code: 404,
        message: "Account not found",
        data: null,
      };
    }

    await accountFound.updateOne({
      current_token: null,
    });

    return {
      code: 200,
      message: "Session closed successfully",
      data: null,
    };
  }

  async logIn(
    data: LogInAuthInput
  ): Promise<ResponseCredentials<string | null>> {
    const incorrectCredentialsMessage =
      "The email or password is incorrect. Please check your credentials and try again.";
    const successfulLoginMessage = "You have successfully logged in into Mart";

    try {
      const accountFound = await model.findOne({ email: data.email });

      if (!accountFound) {
        return {
          code: 404,
          message: incorrectCredentialsMessage,
          data: null,
        };
      }

      const isMatch = await bcrypt.compare(
        data.password,
        accountFound.password
      );

      if (!isMatch) {
        if (accountFound.session_attempts < 10) {
          const accountUpdated = await model.findOneAndUpdate(
            { mid: accountFound.mid },
            { $inc: { session_attempts: 1 } },
            { new: true }
          );

          if (accountUpdated && accountUpdated.session_attempts >= 10) {
            await model.findOneAndUpdate(
              { mid: accountFound.mid },
              { blocked: true }
            );
          }
        }

        return {
          code: 401,
          message: incorrectCredentialsMessage,
          data: null,
        };
      }

      const token = await CreateAccessToken({
        id: accountFound.mid,
        email: accountFound.email,
        status: accountFound.status as any,
        blocked: accountFound.blocked,
      });

      if (!accountFound.blocked) {
        await accountFound.updateOne({ session_attempts: 0 }, { new: true });
      }

      await accountFound.updateOne(
        {
          current_token: token,
          last_login: new Date(),
        },
        { new: true }
      );

      return {
        code: 200,
        message: successfulLoginMessage,
        data: token,
      };
    } catch (error) {
      console.error(error);
      return {
        code: 500,
        message:
          "An error occurred while logging into your account. Please try again.",
        data: null,
      };
    }
  }

  async createCredentials(
    data: CreateAuthInput
  ): Promise<ResponseCredentials<string | null>> {
    try {
      const authFound = await model.findOne({ email: data.email });

      if (authFound) {
        return {
          code: 409,
          message:
            "Oops... There is already an account with that email address.",
          data: null,
        };
      }

      const authCreated = await model.create(data);

      return {
        code: 201,
        message: "Account Created Successfully",
        data: authCreated.current_token,
        send_email: true,
      };
    } catch (error) {
      return {
        code: 500,
        message: `An error occurred while creating the account`,
        data: null,
      };
    }
  }

  async verifyCredentials(
    mid: string,
    code: number
  ): Promise<ResponseCredentials<CredentialsEntity | null>> {
    try {
      const accountFound = await model.findOne({ mid });
      const currentDate = new Date();

      if (!accountFound) {
        return {
          code: 404,
          message: "Account not found",
          data: null,
        };
      }

      if (accountFound.status === "verified") {
        return {
          code: 200,
          message: "Your account has already been verified",
          data: accountFound,
        };
      }

      const expirationDate = accountFound.verification_code.expire_at;

      if (currentDate > expirationDate) {
        return {
          code: 410,
          message: "Verification code has already expired",
          data: null,
        };
      }

      if (accountFound.verification_code.value !== code) {
        return {
          code: 400,
          message:
            "The verification code is invalid, please check the code in your email address",
          data: null,
        };
      }

      const accountVerified = await model.findOneAndUpdate(
        { mid },
        { status: "verified" },
        { new: true }
      );

      return {
        code: 200,
        data: accountVerified,
        message: "Your account has been successfully verified",
        send_email: true,
      };
    } catch (error) {
      return {
        code: 500,
        message:
          "An error occurred while verifying your account, please try again",
        data: null,
      };
    }
  }

  async restorePassword(
    mid: string,
    code: number,
    password: string
  ): Promise<any> {
    throw new Error("Method not implemented.");
  }
  async resendVerificationCode(
    mid: string,
    type: "verification_code" | "password_reset_code" | "unlock_code"
  ): Promise<any> {
    throw new Error("Method not implemented.");
  }
  async changePassword(mid: string, password: string): Promise<any> {
    throw new Error("Method not implemented.");
  }

  async unlockAuth(mid: string, code: number, gmail: string): Promise<any> {
    throw new Error("Method not implemented.");
  }
}
