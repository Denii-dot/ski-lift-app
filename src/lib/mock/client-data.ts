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

export const CLIENT_STATS = {
  activePasses: 1,
  totalSpent: 539.97,
  ridesThisMonth: 1,
  operationalRides: 4,
};

export const MOCK_PASSES: Pass[] = [
  {
    id: "P001",
    typeKey: "season",
    status: "active",
    validUntil: "31.10.2026",
    purchaseDate: "1.04.2026",
    ridesUsed: 47,
  },
  {
    id: "P002",
    typeKey: "singleDay",
    status: "expired",
    validUntil: "15.08.2025",
    purchaseDate: "15.08.2025",
    ridesUsed: 12,
  },
  {
    id: "P004",
    typeKey: "multiDay",
    status: "lost",
    validUntil: "23.03.2026",
    purchaseDate: "20.03.2026",
    ridesUsed: 5,
  },
];

export const PASS_PRODUCTS: PassProduct[] = [
  { id: "single-day", productKey: "singleDay", price: 59.99 },
  { id: "3-day", productKey: "threeDay", price: 149.99 },
  { id: "season", productKey: "season", price: 299.99, popular: true },
  { id: "vip-monthly", productKey: "vipMonthly", price: 149.99 },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "T001",
    date: "1.04.2026",
    time: "10:30:00",
    type: "purchase",
    detailKey: "seasonPass",
    amount: -299.99,
    status: "completed",
  },
  {
    id: "T002",
    date: "10.05.2026",
    time: "14:22:00",
    type: "ride",
    detailKey: "seasonPass",
    amount: null,
    status: "completed",
  },
  {
    id: "T003",
    date: "15.08.2025",
    time: "09:15:00",
    type: "purchase",
    detailKey: "singleDayPass",
    amount: -59.99,
    status: "completed",
  },
  {
    id: "T004",
    date: "20.03.2026",
    time: "11:45:00",
    type: "purchase",
    detailKey: "multiDayPass",
    amount: -179.99,
    status: "completed",
  },
];

export const TRANSACTION_SUMMARY = {
  totalTransactions: 4,
  totalSpent: 539.97,
  ridesTaken: 1,
};

export const MOCK_RIDES: Ride[] = [
  {
    id: "r1",
    nameKey: "thunderStrike",
    typeKey: "rollerCoaster",
    status: "operational",
    openTime: "09:00",
    closeTime: "22:00",
    waitTime: "45 min",
    capacity: "1200/hour",
  },
  {
    id: "r2",
    nameKey: "splashMountain",
    typeKey: "waterRide",
    status: "operational",
    openTime: "10:00",
    closeTime: "21:00",
    waitTime: "30 min",
    capacity: "800/hour",
  },
  {
    id: "r3",
    nameKey: "skyLoop",
    typeKey: "rollerCoaster",
    status: "maintenance",
    openTime: null,
    closeTime: null,
    waitTime: null,
    capacity: "1000/hour",
  },
  {
    id: "r4",
    nameKey: "familyCoaster",
    typeKey: "family",
    status: "operational",
    openTime: "09:00",
    closeTime: "20:00",
    waitTime: "15 min",
    capacity: "600/hour",
  },
  {
    id: "r5",
    nameKey: "verticalDrop",
    typeKey: "thrill",
    status: "operational",
    openTime: "11:00",
    closeTime: "22:00",
    waitTime: "60 min",
    capacity: "900/hour",
  },
  {
    id: "r6",
    nameKey: "waveRider",
    typeKey: "waterRide",
    status: "closed",
    openTime: null,
    closeTime: null,
    waitTime: null,
    capacity: "700/hour",
  },
];

export const RIDE_STATUS_SUMMARY = {
  operational: 4,
  maintenance: 1,
  closed: 1,
};

export function getReportablePasses(): Pass[] {
  return MOCK_PASSES.filter((p) => p.status === "active");
}

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}
