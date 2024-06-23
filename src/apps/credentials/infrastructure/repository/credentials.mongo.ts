import { CreateAccessToken } from "../../../../utils";
import {
  CredentialsEntity,
  CreateAuthInput,
  CredentialsRepository,
  LogInAuthInput,
  ResponseCredentials,
} from "../../domain";
import bcrypt from "bcrypt";
import { CredentialsModel as model } from "../models";

export class CredentialsMongo implements CredentialsRepository {
  signOff(mid: string): Promise<ResponseCredentials<CredentialsEntity | null>> {
    throw new Error("Method not implemented.");
  }

  async logIn(
    data: LogInAuthInput
  ): Promise<ResponseCredentials<string | null>> {
    try {
      const accountFound = await model.findOne({ email: data.email });

      if (!accountFound) {
        return {
          code: 404,
          message:
            "The email or password is incorrect. Please check your credentials and try again.",
          data: null,
        };
      }

      const isMatch = await bcrypt.compare(
        data.password,
        accountFound.password
      );

      if (!isMatch) {
        return {
          code: 401,
          message:
            "The email or password is incorrect. Please check your credentials and try again.",
        };
      }

      const token = await CreateAccessToken({
        id: accountFound.mid,
        email: accountFound.email,
        status: accountFound.status as any,
        last_login: accountFound.last_login,
        blocked: accountFound.blocked,
      });

      await accountFound.updateOne({
        current_token: token,
        last_login: new Date(),
      });

      return {
        code: 200,
        message: "You have successfully logged in into Mart",
        data: token,
      };
    } catch (error) {
      return {
        code: 500,
        message:
          "An error occurred while logging into your account. please try again",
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
