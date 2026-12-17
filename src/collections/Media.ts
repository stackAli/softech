import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
} from "payload";
import { revalidatePath } from "next/cache";
import { isAdmin, isContentTeam } from "../access/roles";

// Images can appear on many pages, so refresh the whole site
const revalidateSite: CollectionAfterChangeHook = ({ doc }) => {
  revalidatePath("/", "layout");
  return doc;
};

const revalidateSiteAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidatePath("/", "layout");
  return doc;
};

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
    create: isContentTeam,
    update: isContentTeam,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateSite],
    afterDelete: [revalidateSiteAfterDelete],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
  ],
  upload: true,
};