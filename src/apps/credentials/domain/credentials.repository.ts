import {
  CredentialsEntity,
  CreateAuthInput,
  LogInAuthInput,
  ResponseCredentials,
} from "./credentials.entity";

export interface CredentialsRepository {
  createCredentials(
    data: CreateAuthInput
  ): Promise<ResponseCredentials<string | null>>;
  verifyCredentials(
    mid: string,
    code: number
  ): Promise<ResponseCredentials<CredentialsEntity | null>>;
  restorePassword(mid: string, code: number, password: string): Promise<any>;
  resendVerificationCode(
    mid: string,
    type: "verification_code" | "password_reset_code" | "unlock_code"
  ): Promise<any>;
  changePassword(mid: string, password: string): Promise<any>;
  logIn(data: LogInAuthInput): Promise<ResponseCredentials<string | null>>;
  signOff(mid: string): Promise<any>;
  unlockAuth(mid: string, code: number, gmail: string): Promise<any>;
}
