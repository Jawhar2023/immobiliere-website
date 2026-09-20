import { Package, AlertTriangle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type StockProduct = {
  id: string;
  name: string;
  category: string;
  stock: number;
  updatedAt: string;
};

export function StockOverviewWidget({
  products,
  onAdjustStock,
  onRestock,
}: {
  products: StockProduct[];
  onAdjustStock: (id: string, next: number) => void;
  onRestock: () => void;
}) {
  const low = products.filter((p) => p.stock <= 3);
  const totalUnits = products.reduce((s, p) => s + p.stock, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="casashop-admin-card p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Références</p>
          <p className="mt-1 font-display text-3xl font-bold">{products.length}</p>
        </div>
        <div className="casashop-admin-card p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Unités en stock</p>
          <p className="mt-1 font-display text-3xl font-bold">{totalUnits}</p>
        </div>
        <div className="casashop-admin-card p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Stock faible (≤3)</p>
          <p className="mt-1 font-display text-3xl font-bold text-amber-500">{low.length}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="casashop-admin-title">Ajuster le stock</h3>
          <p className="casashop-admin-subtitle">Modifiez les quantités ou allez au catalogue produits.</p>
        </div>
        <Button
          type="button"
          onClick={onRestock}
          className="gap-2 bg-primary font-semibold text-on-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Gérer les produits
        </Button>
      </div>

      <div className="overflow-hidden casashop-admin-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted text-left text-muted-foreground">
              <th className="p-4 font-medium">Produit</th>
              <th className="p-4 font-medium">Catégorie</th>
              <th className="p-4 font-medium">Stock</th>
              <th className="p-4 font-medium">Ajuster</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-border hover:bg-muted/50">
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-foreground">{p.name}</span>
                    {p.stock <= 3 && (
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                    )}
                  </div>
                </td>
                <td className="p-4 font-mono text-xs text-muted-foreground">{p.category}</td>
                <td className="p-4">
                  <span
                    className={cn(
                      "font-semibold tabular-nums",
                      p.stock <= 3 ? "text-amber-500" : "text-foreground",
                    )}
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="p-4">
                  <Input
                    type="number"
                    min={0}
                    className="h-9 w-24 border-border bg-background"
                    value={p.stock}
                    onChange={(e) => onAdjustStock(p.id, Number(e.target.value))}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <p className="p-8 text-center text-sm text-muted-foreground">Aucun produit en stock.</p>
        )}
      </div>
    </div>
  );
}
