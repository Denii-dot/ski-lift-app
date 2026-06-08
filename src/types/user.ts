export type UserRole = "client" | "employee" | "manager" | "guest";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export const DEMO_EMAILS: Record<UserRole, string> = {
  client: "client@demo.skilift.pl",
  employee: "employee@demo.skilift.pl",
  manager: "manager@demo.skilift.pl",
  guest: "guest@demo.skilift.pl",
};
