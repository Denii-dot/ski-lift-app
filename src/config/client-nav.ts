import type { IconType } from "react-icons";
import {
  MdCalendarToday,
  MdConfirmationNumber,
  MdDashboard,
  MdHistory,
  MdReportProblem,
  MdVerifiedUser,
} from "react-icons/md";

export interface ClientNavItem {
  href: string;
  labelKey: string;
  icon: IconType;
}

export const CLIENT_NAV_ITEMS: ClientNavItem[] = [
  { href: "/dashboard", labelKey: "nav.dashboard", icon: MdDashboard },
  {
    href: "/dashboard/buy-pass",
    labelKey: "nav.buyPass",
    icon: MdConfirmationNumber,
  },
  {
    href: "/dashboard/my-passes",
    labelKey: "nav.myPasses",
    icon: MdVerifiedUser,
  },
  {
    href: "/dashboard/purchase-history",
    labelKey: "nav.purchaseHistory",
    icon: MdHistory,
  },
  {
    href: "/dashboard/ride-schedule",
    labelKey: "nav.rideSchedule",
    icon: MdCalendarToday,
  },
  {
    href: "/dashboard/report-lost",
    labelKey: "nav.reportLost",
    icon: MdReportProblem,
  },
];
