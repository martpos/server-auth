import * as nodemailer from "nodemailer";
import { SentMessageInfo } from "nodemailer/lib/smtp-transport";
import Mail from "nodemailer/lib/mailer";

export class EmailService {
  transporter: nodemailer.Transporter<SentMessageInfo>;

  constructor(transporter: nodemailer.Transporter<SentMessageInfo>) {
    this.transporter = transporter;
  }

  async sendEmail(options: Mail.Options) {
    const mailOptions: Mail.Options = {
      from: "jeffersonlopezmendoza343@gmail.com",
      to: options.to,
      subject: options.subject,
      text: options.text,
    };

    return this.transporter.sendMail(mailOptions);
  }
}
