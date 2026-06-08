import { apiFetch } from "./http";
import type {
  DashboardData,
  NotificationSummary,
  Pass,
  PassProduct,
  RideScheduleData,
  Transaction,
  TransactionSummary,
} from "@/types/client";

export function fetchDashboard(): Promise<DashboardData> {
  return apiFetch<DashboardData>("/client/dashboard");
}

export function fetchPasses(): Promise<Pass[]> {
  return apiFetch<Pass[]>("/client/passes");
}

export function fetchPassProducts(): Promise<PassProduct[]> {
  return apiFetch<PassProduct[]>("/client/passes/products");
}

export function purchasePass(productKey: string): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>("/client/passes/purchase", {
    method: "POST",
    body: JSON.stringify({ productKey }),
  });
}

export function fetchTransactions(): Promise<Transaction[]> {
  return apiFetch<Transaction[]>("/client/transactions");
}

export function fetchTransactionSummary(): Promise<TransactionSummary> {
  return apiFetch<TransactionSummary>("/client/transactions/summary");
}

export function fetchRideSchedule(): Promise<RideScheduleData> {
  return apiFetch<RideScheduleData>("/client/rides/schedule");
}

export function fetchReportablePasses(): Promise<Pass[]> {
  return apiFetch<Pass[]>("/client/passes/reportable");
}

export function reportLostPass(
  passId: string,
  reason: string
): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>("/client/passes/report-lost", {
    method: "POST",
    body: JSON.stringify({ passId, reason }),
  });
}

export function fetchNotifications(): Promise<NotificationSummary> {
  return apiFetch<NotificationSummary>("/client/notifications");
}

export function markNotificationsRead(): Promise<{ updated: number }> {
  return apiFetch<{ updated: number }>("/client/notifications/read-all", {
    method: "POST",
  });
}
