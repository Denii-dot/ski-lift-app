export type PassStatus = "active" | "expired" | "lost";
export type RideStatus = "operational" | "maintenance" | "closed";
export type TransactionType = "purchase" | "ride" | "refund";
export type TransactionFilter = "all" | "purchases" | "rides" | "refunds";
export type PassTypeKey = "season" | "singleDay" | "multiDay";
export type ProductKey = "singleDay" | "threeDay" | "season" | "vipMonthly";
export type TransactionDetailKey =
  | "seasonPass"
  | "singleDayPass"
  | "multiDayPass";
export type RideNameKey =
  | "thunderStrike"
  | "splashMountain"
  | "skyLoop"
  | "familyCoaster"
  | "verticalDrop"
  | "waveRider";
export type RideTypeKey = "rollerCoaster" | "waterRide" | "family" | "thrill";

export interface Pass {
  id: string;
  typeKey: PassTypeKey;
  status: PassStatus;
  validUntil: string;
  purchaseDate: string;
  ridesUsed: number;
}

export interface PassProduct {
  id: string;
  productKey: ProductKey;
  price: number;
  popular?: boolean;
}

export interface Transaction {
  id: string;
  date: string;
  time: string;
  type: TransactionType;
  detailKey: TransactionDetailKey;
  amount: number | null;
  status: "completed";
}

export interface Ride {
  id: string;
  nameKey: RideNameKey;
  typeKey: RideTypeKey;
  status: RideStatus;
  openTime: string | null;
  closeTime: string | null;
  waitTime: string | null;
  capacity: string;
}

export interface DashboardStats {
  activePasses: number;
  totalSpent: number;
  ridesThisMonth: number;
  operationalRides: number;
}

export interface TransactionSummary {
  totalTransactions: number;
  totalSpent: number;
  ridesTaken: number;
}

export interface RideStatusSummary {
  operational: number;
  maintenance: number;
  closed: number;
}

export interface DashboardData {
  stats: DashboardStats;
  passes: Pass[];
  recentTransactions: Transaction[];
  activePass: Pass | null;
}

export interface RideScheduleData {
  scheduleDate: string;
  rides: Ride[];
  summary: RideStatusSummary;
}

export type NotificationKind = "pass_purchased" | "pass_lost";

export interface Notification {
  id: string;
  kind: NotificationKind;
  passId: string;
  typeKey: PassTypeKey;
  validFrom: string;
  validUntil: string;
  read: boolean;
  createdAt: string;
}

export interface NotificationSummary {
  unreadCount: number;
  items: Notification[];
}

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}
