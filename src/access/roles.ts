import type { Access, AccessResult, FieldAccess } from "payload";

type MaybeUser = { id?: number | string; role?: string | null } | null | undefined;

export const hasRole = (user: MaybeUser, roles: string[]) =>
  Boolean(user?.role && roles.includes(user.role));

// ---------- General ----------

export const isAdmin: Access = ({ req: { user } }) => hasRole(user, ["admin"]);

export const isAdminOrHR: Access = ({ req: { user } }) =>
  hasRole(user, ["admin", "hr"]);

export const isContentTeam: Access = ({ req: { user } }) =>
  hasRole(user, ["admin", "hr", "editor"]);

export const isLoggedIn: Access = ({ req: { user } }) => Boolean(user);

// ---------- Users ----------

// Admin and HR see everyone; others only see themselves
export const canReadUsers: Access = ({ req: { user } }): AccessResult => {
  if (!user) return false;
  if (hasRole(user, ["admin", "hr"])) return true;
  return { id: { equals: user.id } };
};

// Admin edits anyone; HR edits anyone except Admins; others only themselves
export const canUpdateUsers: Access = ({ req: { user } }): AccessResult => {
  if (!user) return false;
  if (hasRole(user, ["admin"])) return true;
  if (hasRole(user, ["hr"])) return { role: { not_equals: "admin" } };
  return { id: { equals: user.id } };
};

// Admin removes anyone; HR removes anyone except Admins
export const canDeleteUsers: Access = ({ req: { user } }): AccessResult => {
  if (hasRole(user, ["admin"])) return true;
  if (hasRole(user, ["hr"])) return { role: { not_equals: "admin" } };
  return false;
};

// Only Admin and HR can change the role dropdown
export const canChangeRoles: FieldAccess = ({ req: { user } }) =>
  hasRole(user, ["admin", "hr"]);