import {
  CredentialsEntity,
  CreateAuthInput,
  LogInAuthInput,
  ResponseCredentials,
  UserPartialData,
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
  getCredentials(mid : string): Promise<ResponseCredentials<UserPartialData | null>>
  restorePassword(mid: string, code: number, password: string): Promise<any>;
  resendVerificationCode(
    mid: string,
    type: "verification_code" | "password_reset_code" | "unlock_code"
  ): Promise<any>;
  changePassword(mid: string, password: string): Promise<any>;
  signOff(mid: string): Promise<ResponseCredentials<CredentialsEntity | null>>;
  generateExchangeToken(
    mid: string,
    mart_client_id: string
  ): Promise<ResponseCredentials<string | null>>;
  validateExchangeToken(
    exchange_token: string,
    mart_client_id: string,
    mart_secret_key: string,
    account_mid: string,
    scope: string
  ): Promise<ResponseCredentials<string | null>>;
  unlockAuth(mid: string, code: number, gmail: string): Promise<any>;
}
