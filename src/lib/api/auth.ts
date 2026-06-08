import { apiFetch } from "./http";
import type { User, UserRole } from "@/types/user";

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
  | { ok: true; user: User }
  | { ok: false; error: RegisterErrorCode };

export async function loginApi(
  email: string,
  password: string
): Promise<User> {
  return apiFetch<User>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function quickLoginApi(role: UserRole): Promise<User> {
  return apiFetch<User>("/auth/quick-login", {
    method: "POST",
    body: JSON.stringify({ role }),
  });
}

export async function registerApi(
  input: RegisterInput
): Promise<RegisterResult> {
  const result = await apiFetch<{
    ok: boolean;
    user?: User;
    error?: RegisterErrorCode;
  }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });

  if (!result.ok || !result.user) {
    return { ok: false, error: result.error ?? "emailExists" };
  }

  return { ok: true, user: result.user };
}

export async function checkHealth(): Promise<boolean> {
  try {
    await apiFetch<{ status: string }>("/health");
    return true;
  } catch {
    return false;
  }
}
