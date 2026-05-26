import type { MockUser } from "./users";

const REGISTERED_USERS_KEY = "ski-lift-ticket-registered-users";

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export type RegisterErrorCode =
  | "emptyName"
  | "invalidEmail"
  | "passwordShort"
  | "passwordMismatch"
  | "emailExists";

export type RegisterResult =
  | { ok: true; user: MockUser }
  | { ok: false; error: RegisterErrorCode };

function readRegisteredUsers(): MockUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as MockUser[];
  } catch {
    return [];
  }
}

function writeRegisteredUsers(users: MockUser[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
}

export function getRegisteredUsers(): MockUser[] {
  return readRegisteredUsers();
}

export function findRegisteredUserByEmail(email: string): MockUser | null {
  const normalized = email.trim().toLowerCase();
  return (
    readRegisteredUsers().find((u) => u.email.toLowerCase() === normalized) ??
    null
  );
}

export function registerMockUser(input: RegisterInput): RegisterResult {
  const fullName = input.fullName.trim();
  const email = input.email.trim().toLowerCase();
  const password = input.password;
  const confirmPassword = input.confirmPassword;

  if (!fullName) {
    return { ok: false, error: "emptyName" };
  }
  if (!email || !email.includes("@")) {
    return { ok: false, error: "invalidEmail" };
  }
  if (password.length < 4) {
    return { ok: false, error: "passwordShort" };
  }
  if (password !== confirmPassword) {
    return { ok: false, error: "passwordMismatch" };
  }
  if (findRegisteredUserByEmail(email)) {
    return { ok: false, error: "emailExists" };
  }

  const user: MockUser = {
    id: `u-registered-${Date.now()}`,
    email,
    name: fullName,
    role: "client",
  };

  const users = readRegisteredUsers();
  users.push(user);
  writeRegisteredUsers(users);

  return { ok: true, user };
}
