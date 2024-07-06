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
  logIn(data: LogInAuthInput): Promise<ResponseCredentials<string | null>>;
  restorePassword(mid: string, code: number, password: string): Promise<any>;
  resendVerificationCode(
    mid: string,
    type: "verification_code" | "password_reset_code" | "unlock_code"
  ): Promise<any>;
  changePassword(mid: string, password: string): Promise<any>;
  signOff(mid: string): Promise<ResponseCredentials<CredentialsEntity | null>>;
  generateExangeToken(mid: string, mart_app_id: string): Promise<any>;
  unlockAuth(mid: string, code: number, gmail: string): Promise<any>;
}
