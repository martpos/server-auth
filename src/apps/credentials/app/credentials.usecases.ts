import { transporterMailer } from "../../../config/mailer";
import { EmailService } from "../../../helpers";
import {
  CreateAuthInput,
  LogInAuthInput,
  CredentialsRepository,
  CredentialsValue,
} from "../domain";
import bcrypt from "bcrypt";

const mailer = new EmailService(transporterMailer);

export class CredentialsUseCases {
  constructor(private readonly use: CredentialsRepository) {}
  public createAuth = async (data: CreateAuthInput) => {
    const value = new CredentialsValue(data);
    const encrytedPassword = await bcrypt.hash(value.password, 10);
    const authCreated = await this.use.createCredentials({
      ...value,
      password: encrytedPassword,
    });

    if (authCreated?.send_email) {
      await mailer.sendEmail({
        to: authCreated.data?.email,
        subject: "Welcome to Mart!",
        text: `We are thrilled to have you join our community.\n\nFeel free to explore our platform and discover all the amazing features we offer.\n\nIf you have any questions or need assistance, please don't hesitate to reach out to us.`,
      });

      await mailer.sendEmail({
        to: authCreated.data?.email,
        subject: "Verify your Mart account",
        text: `Thank you for registering with us!\n\nYour verification code is: ${authCreated.data?.verification_code.value}\n\nThis code expires in 30 days. Please use it to verify your account`,
      });
    }

    return authCreated;
  };
  public verifyAuth = async (mid: string, code: number) => {
    const auth = await this.use.verifyCredentials(mid, code);
    if (auth.send_email) {
      await mailer.sendEmail({
        to: auth?.data?.email,
        subject: "Your Mart account has been successfully verified!",
        text: `Your Mart account has been successfully verified.\n\nWe are thrilled to have you join our community.\n\nFeel free to explore our platform and discover all the amazing features we offer.\n\nIf you have any questions or need assistance, please don't hesitate to reach out to us.`,
      });
    }
    return auth;
  };
  public changePassword = async (mid: string, password: string) => {
    const newPassword = await this.use.changePassword(mid, password);
    return newPassword;
  };
  public restorePassword = async (
    mid: string,
    code: number,
    password: string
  ) => {
    const newPassword = await this.use.restorePassword(mid, code, password);
    return newPassword;
  };
  public resendVerificationCode = async (
    mid: string,
    type: "verification_code" | "password_reset_code" | "unlock_code"
  ) => {
    const code = await this.use.resendVerificationCode(mid, type);
    return code;
  };
  public logIn = async (mid: string, data: LogInAuthInput) => {
    const auth = await this.use.logIn(mid, data);
    return auth;
  };
  public signOff = async (mid: string) => {
    const auth = await this.use.signOff(mid);
    return auth;
  };
  public unlockAuth = async (mid: string, code: number, gmail: string) => {
    const auth = await this.use.unlockAuth(mid, code, gmail);
    return auth;
  };
}
