"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { passwordChangedEmail } from "@/emails/passwordChanged";

export type ResetState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function resetPasswordAction(
  _prevState: ResetState,
  formData: FormData
): Promise<ResetState> {
  const token = String(formData.get("token") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!token) {
    return { status: "error", message: "This link is invalid." };
  }

  if (password.length < 8) {
    return { status: "error", message: "Password must be at least 8 characters." };
  }

  if (password !== confirmPassword) {
    return { status: "error", message: "The two passwords don't match." };
  }

  const payload = await getPayload({ config });

  let email: string;

  try {
    const result = await payload.resetPassword({
      collection: "users",
      data: { token, password },
      overrideAccess: true,
    });
    email = result.user.email as string;
  } catch {
    return {
      status: "error",
      message:
        "This link is invalid or has expired. Use 'Forgot password?' on the login page to get a new one.",
    };
  }

  try {
    await payload.sendEmail({
      to: email,
      subject: "Your Society Events password was changed",
      html: passwordChangedEmail({
        email,
        loginUrl: `${process.env.SITE_URL}/admin`,
      }),
    });
  } catch (err) {
    payload.logger.error({ err }, "Failed to send password changed email");
  }

  return {
    status: "success",
    message: "Your password has been set. You can now log in.",
  };
}