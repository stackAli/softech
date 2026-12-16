import type { CollectionConfig } from "payload";
import { isAdmin, isContentTeam } from "../access/roles";

export const Events: CollectionConfig = {
  slug: "events",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "date", "venue"],
  },
  access: {
    read: () => true,
    create: isContentTeam,
    update: isContentTeam,
    delete: isAdmin,
  },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: { position: "sidebar" },
    },
    {
      name: "date",
      type: "date",
      required: true,
      admin: { date: { pickerAppearance: "dayAndTime" } },
    },
    { name: "venue", type: "text", required: true },
    { name: "coverImage", type: "upload", relationTo: "media" },
    { name: "description", type: "richText" },
    { name: "registrationOpen", type: "checkbox", defaultValue: true },
  ],
};