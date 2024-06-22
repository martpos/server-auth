import { z } from "zod";

export const createAuthZod = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email" }),
  password: z
    .string()
    .min(8, {
      message: "Enter a longer password",
    })
    .max(128, {
      message: "Password can only be 32 characters",
    })
    .regex(/[a-z]/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/\d/, { message: "Password must contain at least one number" })
    .regex(/[@$!%*?&]/, {
      message:
        "The password must contain at least one special character (@, $, !, %, *, ?, &)",
    }),
});

export const updateAuthZod = z.object({
  password: z
    .string()
    .min(8, {
      message: "Enter a longer password",
    })
    .max(128, {
      message: "Password can only be 32 characters",
    })
    .regex(/[a-z]/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/\d/, { message: "Password must contain at least one number" })
    .regex(/[@$!%*?&]/, {
      message:
        "The password must contain at least one special character (@, $, !, %, *, ?, &)",
    }),
});

export const verifyAuthZod = z.object({
  code: z
    .number()
    .min(1, {
      message: "Verification code is required, please verify your email",
    }),
});
