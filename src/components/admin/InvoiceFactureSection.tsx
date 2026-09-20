import { useMemo, useState } from "react";
import { FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDT, formatReceivedAt } from "@/lib/casashopAdminAnalytics";
import type { CheckoutBooking } from "@/lib/casashopAdminStorage";
import { cn } from "@/lib/utils";

type Lang = "fr" | "en" | "ar";

export function InvoiceFactureSection({
  bookings,
  lang,
}: {
  bookings: CheckoutBooking[];
  lang: Lang;
}) {
  const invoiceable = useMemo(
    () => bookings.filter((b) => b.status === "confirmed" || b.status === "completed"),
    [bookings],
  );
  const [selectedId, setSelectedId] = useState<string | null>(invoiceable[0]?.id ?? null);
  const selected = invoiceable.find((b) => b.id === selectedId) ?? null;

  const labels = {
    title: lang === "en" ? "Invoices" : lang === "ar" ? "الفواتير" : "Factures",
    subtitle:
      lang === "en"
        ? "Confirmed and completed orders."
        : lang === "ar"
          ? "الطلبات المؤكدة والمكتملة."
          : "Commandes confirmées et terminées.",
    empty:
      lang === "en"
        ? "No invoiceable orders yet."
        : lang === "ar"
          ? "لا توجد فواتير بعد."
          : "Aucune facture pour le moment.",
    print: lang === "en" ? "Print" : lang === "ar" ? "طباعة" : "Imprimer",
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="casashop-admin-card overflow-hidden lg:col-span-2">
        <div className="border-b border-border p-5">
          <h3 className="casashop-admin-title">{labels.title}</h3>
          <p className="casashop-admin-subtitle mt-1">{labels.subtitle}</p>
        </div>
        <div className="max-h-[560px] overflow-y-auto">
          {invoiceable.length === 0 ? (
            <p className="p-8 text-center text-sm text-muted-foreground">{labels.empty}</p>
          ) : (
            invoiceable.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedId(b.id)}
                className={cn(
                  "flex w-full items-start gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-muted",
                  selectedId === b.id && "bg-primary/10",
                )}
              >
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs font-semibold text-primary">{b.id}</p>
                  <p className="truncate text-sm text-foreground">{b.customerName}</p>
                  <p className="text-xs text-muted-foreground">{formatDT(b.total)}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <div className="casashop-admin-card p-6 lg:col-span-3">
        {!selected ? (
          <p className="py-16 text-center text-sm text-muted-foreground">{labels.empty}</p>
        ) : (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Facture {selected.id}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatReceivedAt(selected.createdAt)} · {selected.status}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-1.5 border-border"
                onClick={() => window.print()}
              >
                <Printer className="h-4 w-4" />
                {labels.print}
              </Button>
            </div>

            <div className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Client</p>
                <p className="text-sm font-medium">{selected.customerName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Téléphone</p>
                <p className="text-sm">{selected.phone}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-muted-foreground">Adresse</p>
                <p className="text-sm">{selected.address}</p>
              </div>
            </div>

            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 font-medium">Article</th>
                  <th className="py-2 font-medium">Qté</th>
                  <th className="py-2 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {selected.items.map((line) => (
                  <tr key={`${selected.id}-${line.id}-${line.name}`} className="border-b border-border">
                    <td className="py-2.5 text-foreground">{line.name}</td>
                    <td className="py-2.5">{line.quantity}</td>
                    <td className="py-2.5 text-right font-medium">
                      {formatDT(line.unitPrice * line.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end border-t border-border pt-4">
              <p className="font-display text-lg font-bold text-primary">
                Total {formatDT(selected.total)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
