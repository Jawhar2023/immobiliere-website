import type { CheckoutBooking } from "@/lib/casashopAdminStorage";

const PIE_COLORS = ["#E4A098", "#a855f7", "#eab308", "#f97316", "#22c55e", "#38bdf8"];

export function formatDT(value: number): string {
  return `${value.toLocaleString("fr-TN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT`;
}

export function formatReceivedAt(iso: string): string {
  try {
    return new Date(iso).toLocaleString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function getTotalRevenue(orders: CheckoutBooking[]): number {
  return orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + (o.total || 0), 0);
}

export function getMonthlyOrderStats(orders: CheckoutBooking[]) {
  const now = new Date();
  const months: { key: string; month: string; bookings: number; revenue: number }[] = [];

  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const month = d.toLocaleString("fr-FR", { month: "short", year: "2-digit" });
    months.push({ key, month, bookings: 0, revenue: 0 });
  }

  const index = new Map(months.map((m, i) => [m.key, i]));
  for (const o of orders) {
    const d = new Date(o.createdAt);
    if (Number.isNaN(d.getTime())) continue;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const idx = index.get(key);
    if (idx === undefined) continue;
    months[idx].bookings += 1;
    if (o.status !== "cancelled") months[idx].revenue += o.total || 0;
  }

  return months.map(({ month, bookings, revenue }) => ({ month, bookings, revenue }));
}

export function getProductMixForPie(orders: CheckoutBooking[]) {
  const map = new Map<string, number>();
  for (const o of orders) {
    if (o.status === "cancelled") continue;
    for (const item of o.items) {
      map.set(item.name, (map.get(item.name) || 0) + item.quantity);
    }
  }
  return Array.from(map.entries())
    .map(([name, value], i) => ({
      name,
      value,
      color: PIE_COLORS[i % PIE_COLORS.length],
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);
}
