import type { CollectionConfig } from "payload";
import { APIError } from "payload";
import {
  canChangeRoles,
  canDeleteUsers,
  canReadUsers,
  canUpdateUsers,
  hasRole,
  isAdminOrHR,
} from "../access/roles";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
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