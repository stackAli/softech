import type { CollectionConfig } from "payload";
import { isAdminOrHR, isLoggedIn } from "../access/roles";

export const Registrations: CollectionConfig = {
  slug: "registrations",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "rollNumber", "event", "createdAt"],
  },
  access: {
    read: isLoggedIn,
    create: isAdminOrHR,
    update: isAdminOrHR,
    delete: isAdminOrHR,
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "rollNumber", type: "text", required: true },
    {
      name: "event",
      type: "relationship",
      relationTo: "events",
      required: true,
    },
  ],
};