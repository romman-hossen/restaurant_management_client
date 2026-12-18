import {
  CalendarDays,
  ClipboardList,
  CreditCard,
  FolderOpen,
  History,
  LayoutDashboard,
  Mail,
  Settings,
  ShoppingCart,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";

const siteLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/items", label: "Food Items" },
  { href: "/categories", label: "Categories" },
  { href: "/reservations", label: "Reservations" },
  { href: "/orders", label: "Orders" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Only an admin sees the link to the dashboard
export const navLinksFor = (user) =>
  user?.role === "admin"
    ? [...siteLinks, { href: "/admin/dashboard", label: "Admin", match: "/admin" }]
    : siteLinks;

// The left menu inside the dashboard. "alert" is the counter shown next to it.
export const adminLinks = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/cart", label: "Cart", icon: ShoppingCart },
  { href: "/admin/orders", label: "Manage Orders", icon: ClipboardList, alert: "orders" },
  { href: "/admin/menu", label: "Food Management", icon: UtensilsCrossed },
  { href: "/admin/categories", label: "Manage Category", icon: FolderOpen },
  { href: "/admin/customers", label: "Customers", icon: Users },
  {
    href: "/admin/reservations",
    label: "Reservations",
    icon: CalendarDays,
    alert: "reservations",
  },
  { href: "/admin/payments", label: "Manage Payment", icon: CreditCard },
  { href: "/admin/messages", label: "Messages", icon: Mail, alert: "messages" },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: History },
  { href: "/admin/profile", label: "Profile", icon: UserRound },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export const isActive = (href, pathname) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
