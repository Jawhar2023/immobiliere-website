import type { CheckoutBooking } from "@/lib/casashopAdminStorage";

export function downloadBookingsExportCsv(
  bookings: CheckoutBooking[],
  lang: "fr" | "en" | "ar" = "fr",
) {
  const headers =
    lang === "en"
      ? ["ID", "Name", "Email", "Phone", "Address", "Items", "Status", "Total", "Created"]
      : lang === "ar"
        ? ["المعرف", "الاسم", "البريد", "الهاتف", "العنوان", "المنتجات", "الحالة", "المجموع", "التاريخ"]
        : ["ID", "Nom", "E-mail", "Téléphone", "Adresse", "Articles", "Statut", "Total", "Créé le"];

  const rows = bookings.map((b) => [
    b.id,
    b.customerName,
    b.email,
    b.phone,
    b.address,
    b.items.map((i) => `${i.quantity}x ${i.name}`).join("; "),
    b.status,
    String(b.total),
    b.createdAt,
  ]);

  const escape = (cell: string) => `"${String(cell).replace(/"/g, '""')}"`;
  const csv = [headers, ...rows].map((r) => r.map(escape).join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `casashop-commandes-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
