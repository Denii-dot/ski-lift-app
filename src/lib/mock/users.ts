export type UserRole = "client" | "employee" | "manager" | "guest";

export interface MockUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export const MOCK_USERS: Record<UserRole, MockUser> = {
  client: {
    id: "u-client-1",
    email: "client@demo.skilift.pl",
    name: "John Smith",
    role: "client",
  },
  employee: {
    id: "u-employee-1",
    email: "employee@demo.skilift.pl",
    name: "Anna Nowak",
    role: "employee",
  },
  manager: {
    id: "u-manager-1",
    email: "manager@demo.skilift.pl",
    name: "Piotr Wiśniewski",
    role: "manager",
  },
  guest: {
    id: "u-guest-1",
    email: "guest@demo.skilift.pl",
    name: "Gość",
    role: "guest",
  },
};

/** Demo auth — built-in demo accounts. */
export function authenticateMockUser(email: string): MockUser | null {
  const normalized = email.trim().toLowerCase();
  const user = Object.values(MOCK_USERS).find(
    (u) => u.email.toLowerCase() === normalized
  );
  return user ?? null;
}

export function getMockUserByRole(role: UserRole): MockUser {
  return MOCK_USERS[role];
}
