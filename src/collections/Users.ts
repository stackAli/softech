import type { CollectionAfterChangeHook, CollectionConfig } from "payload";
import { APIError } from "payload";
import {
  canChangeRoles,
  canDeleteUsers,
  canReadUsers,
  canUpdateUsers,
  hasRole,
  isAdminOrHR,
} from "../access/roles";
import { welcomeUserEmail } from "../emails/welcomeUser";
import { resetPasswordEmail } from "../emails/resetPassword";

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

const sendWelcomeEmail: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== "create" || !req.user) {
    return doc;
  }

  try {
    const token = await req.payload.forgotPassword({
      collection: "users",
      data: { email: doc.email },
      disableEmail: true,
      expiration: SEVEN_DAYS,
      req,
    });

    await req.payload.sendEmail({
      to: doc.email,
      subject: "Your Society Events account is ready",
      html: welcomeUserEmail({
        email: doc.email,
        role: doc.role,
        setPasswordUrl: `${process.env.SITE_URL}/reset-password/${token}`,
      }),
    });
  } catch (err) {
    req.payload.logger.error({ err }, "Failed to send welcome email");
  }

  return doc;
};

export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    forgotPassword: {
      generateEmailSubject: () => "Reset your Society Events password",
      generateEmailHTML: (args) =>
        resetPasswordEmail({
          resetUrl: `${process.env.SITE_URL}/reset-password/${args?.token}`,
        }),
    },
  },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "role"],
    hidden: ({ user }) => !hasRole(user, ["admin", "hr"]),
  },
  access: {
    read: canReadUsers,
    create: isAdminOrHR,
    update: canUpdateUsers,
    delete: canDeleteUsers,
  },
  hooks: {
    afterChange: [sendWelcomeEmail],
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "employee",
      saveToJWT: true,
      options: [
        { label: "Admin", value: "admin" },
        { label: "HR", value: "hr" },
        { label: "Editor", value: "editor" },
        { label: "Employee", value: "employee" },
      ],
      access: {
        create: canChangeRoles,
        update: canChangeRoles,
      },
      hooks: {
        beforeChange: [
          ({ value, originalDoc, req }) => {
            const becomingAdmin = value === "admin" && originalDoc?.role !== "admin";

            if (becomingAdmin && !hasRole(req.user, ["admin"])) {
              throw new APIError(
                "Only an Admin can give someone the Admin role.",
                403,
                undefined,
                true
              );
            }

            return value;
          },
        ],
      },
    },
  ],
};