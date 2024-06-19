import {
  CredentialsEntity,
  CreateAuthInput,
  CredentialsRepository,
  LogInAuthInput,
  ResponseCredentials,
} from "../../domain";
import { CredentialsModel as model } from "../models";

export class CredentialsMongo implements CredentialsRepository {
  async createCredentials(
    data: CreateAuthInput
  ): Promise<ResponseCredentials<CredentialsEntity | null>> {
    try {
      const authFound = await model.findOne({ gmail: data.email });

      if (authFound) {
        return {
          code: 409,
          data: null,
          message:
            "Oops... There is already an account with that email address.",
        };
      }

      const authCreated = await model.create(data);
      return {
        code: 201,
        message: "Account Created Successfully",
        data: authCreated,
        send_email: true,
      };
    } catch (error: any) {
      return {
        code: 500,
        message: `An error occurred while creating the account: ${error.message}`,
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
          message: "Invalid verification code",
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
  async logIn(mid: string, data: LogInAuthInput): Promise<any> {
    throw new Error("Method not implemented.");
  }
  async signOff(mid: string): Promise<any> {
    throw new Error("Method not implemented.");
  }
  async unlockAuth(mid: string, code: number, gmail: string): Promise<any> {
    throw new Error("Method not implemented.");
  }
}
