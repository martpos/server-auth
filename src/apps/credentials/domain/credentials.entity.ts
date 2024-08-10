export interface CodeType {
  value: number;
  expire_at: Date;
}

export interface CredentialsEntity {
  uuid: string;
  mid: string;
  ref: string;
  email: string;
  password: string;
  status: "pending" | "verified" | "blocked";
  verification_code: CodeType;
  password_reset_code: CodeType;
  unlock_code: CodeType;
  session_attempts: number;
  blocked: boolean;
  last_login: Date;
  current_token: string;
  token_exchange: {
    value: string;
    expire_at: Date;
  };
}

export interface ResponseCredentials<T = null> {
  code: number;
  message: string;
  data?: T;
  send_email?: boolean;
}

export type UserPartialData = Pick<CredentialsEntity, "mid"| "blocked" | "email" | "last_login" | "status" >
export type CreateAuthInput = Pick<CredentialsEntity, "email" | "password">;
export type LogInAuthInput = Pick<CredentialsEntity, "email" | "password">;
export type UpdatePasswordInput = Pick<CredentialsEntity, "password">;
