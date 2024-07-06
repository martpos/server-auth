import { mid } from "@mart-dev/id";
import { v4 as uuid } from "uuid";
import { CreateAccessToken, generateCode } from "../../../utils";
import {
  CredentialsEntity,
  CodeType,
  CreateAuthInput,
} from "./credentials.entity";

export class CredentialsValue implements CredentialsEntity {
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
  token_exchange: { value: string; expire_at: Date };

  constructor({ email, password }: CreateAuthInput) {
    this.uuid = uuid();
    this.mid = mid({ prefix: "auth-", charactersSet: "all", length: 64 });
    this.ref = mid({ prefix: "ref-", charactersSet: "all", length: 64 });
    this.email = email;
    this.password = password;
    this.status = "pending";
    this.session_attempts = 0;
    this.blocked = false;
    this.last_login = new Date();
    this.verification_code = new generateCode("30-days");
    this.password_reset_code = new generateCode("24-hours");
    this.unlock_code = new generateCode("24-hours");
    this.current_token = "";
    this.token_exchange = {
      expire_at: new Date(Date.now() + 5 * 60 * 1000),
      value: mid({
        prefix: "token-exchange",
        charactersSet: "numbers",
        length: 32,
      }),
    };
  }
}
