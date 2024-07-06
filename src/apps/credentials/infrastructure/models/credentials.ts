import { Schema, model, Document } from "mongoose";
import { CredentialsEntity } from "../../domain";

interface AuthenticationCredentialsDocument
  extends Document,
    CredentialsEntity {}

const AuthenticationCredentialsSchema =
  new Schema<AuthenticationCredentialsDocument>(
    {
      uuid: {
        type: String,
        required: true,
        unique: true,
      },
      mid: {
        type: String,
        required: true,
        unique: true,
      },
      ref: {
        type: String,
        required: true,
        unique: true,
      },
      email: {
        type: String,
        required: true,
        unique: true,
      },
      password: {
        type: String,
        required: true,
      },
      status: {
        type: String,
        required: true,
      },
      verification_code: {
        value: {
          type: Number,
          required: true,
        },
        expire_at: {
          type: Date,
          required: true,
        },
      },
      password_reset_code: {
        value: {
          type: Number,
          required: true,
        },
        expire_at: {
          type: Date,
          required: true,
        },
      },
      unlock_code: {
        value: {
          type: Number,
          required: true,
        },
        expire_at: {
          type: Date,
          required: true,
        },
      },
      current_token: {
        type: String,
        required: true,
      },
      session_attempts: {
        type: Number,
        default: 0,
        required: true,
      },
      blocked: {
        type: Boolean,
        default: false,
        required: true,
      },
      token_exchange: {
        value: {
          type: String,
        },
        expire_at: {
          type: Date,
        },
      },
      last_login: {
        type: Date,
        default: null,
        required: true,
      },
    },
    {
      timestamps: true,
      versionKey: false,
      id: false,
    }
  );

const CredentialsModel = model<AuthenticationCredentialsDocument>(
  "Credentials",
  AuthenticationCredentialsSchema
);

export { CredentialsModel };
