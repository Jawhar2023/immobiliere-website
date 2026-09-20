import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  DollarSign,
  Activity,
  Trash2,
  Pencil,
  LogOut,
  Phone,
  Mail,
  MapPin,
  Package,
  FileDown,
  Layers,
  FileText,
  Warehouse,
  User as UserIcon,
  Receipt,
  ShoppingBag,
  StickyNote,
  Save,
  Sparkles,
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCasashopAdminData } from "@/hooks/useCasashopAdminData";
import { logoutAdmin } from "@/lib/adminAuth";
import {
  addManualCustomer,
  addAdminProduct,
  deleteBooking,
  deleteManualCustomer,
  deleteAdminProduct,
  getCustomerProfileForDerivedKey,
  getCustomerProfileForManual,
  syncCatalogToAdminProducts,
  updateBookingStatus,
  updateManualCustomer,
  updateAdminProduct,
  addCustomShopCategory,
  deleteCustomShopCategory,
  getCustomShopCategories,
  listAllShopCategorySlugs,
  effectiveShopCategorySlug,
  BUILTIN_SHOP_CATEGORY_SLUGS,
  type BookingStatus,
  type CheckoutBooking,
  type CustomerProfile,
  type AdminProduct,
} from "@/lib/casashopAdminStorage";
import { products as SHOP_CATALOG } from "@/data/products";
import {
  formatReceivedAt,
  formatDT,
  getMonthlyOrderStats,
  getProductMixForPie,
  getTotalRevenue,
} from "@/lib/casashopAdminAnalytics";
import { cn } from "@/lib/utils";
import { downloadBookingsExportCsv } from "@/lib/bookingCsvExport";
import { InvoiceFactureSection } from "@/components/admin/InvoiceFactureSection";
import { StockOverviewWidget } from "@/components/admin/StockOverviewWidget";
import { translateShopCategoryLabelsFromSlug } from "@/lib/aiCategoryLabels";

type TabId =
  | "overview"
  | "categories"
  | "optic"
  | "stock"
  | "bookings"
  | "customers"
  | "analytics"
  | "facture";

type Lang = "fr" | "en" | "ar";

const TAB_LABELS: Record<TabId, Record<Lang, string>> = {
  overview: { fr: "Vue d'ensemble", en: "Overview", ar: "نظرة عامة" },
  categories: { fr: "Rayons", en: "Categories", ar: "الأقسام" },
  optic: { fr: "Produits", en: "Products", ar: "المنتجات" },
  stock: { fr: "Stock", en: "Stock", ar: "المخزون" },
  bookings: { fr: "Commandes", en: "Orders", ar: "الطلبات" },
  customers: { fr: "Clients", en: "Customers", ar: "العملاء" },
  analytics: { fr: "Analytique", en: "Analytics", ar: "التحليلات" },
  facture: { fr: "Facture", en: "Invoice", ar: "فاتورة" },
};

const BACK_LINK: Record<Lang, string> = {
  fr: "← Retour au site",
  en: "← Back to site",
  ar: "← العودة للموقع",
};

const sidebarItems: { id: TabId; icon: typeof LayoutDashboard }[] = [
  { id: "overview", icon: LayoutDashboard },
  { id: "categories", icon: Layers },
  { id: "optic", icon: Package },
  { id: "stock", icon: Warehouse },
  { id: "bookings", icon: CalendarCheck },
  { id: "customers", icon: Users },
  { id: "analytics", icon: BarChart3 },
  { id: "facture", icon: FileText },
];

const chartTooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "8px",
  color: "hsl(var(--foreground))",
  fontSize: "12px",
} as const;

const ACCENT_BRAND = "#E4A098";

const statusColors: Record<BookingStatus, string> = {
  pending: "bg-amber-500/20 text-amber-400",
  confirmed: "bg-cyan-500/20 text-cyan-300",
  completed: "bg-emerald-500/20 text-emerald-400",
  cancelled: "bg-destructive/20 text-destructive",
};

const CATEGORY_LABELS: Record<string, string> = {
  salon: "Salon",
  "salle-a-manger": "Salle à manger",
  chambre: "Chambre",
  eclairage: "Éclairage",
  decoration: "Décoration",
  other: "Autre",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookings, products, manualCustomers, derivedCustomers, refresh } = useCasashopAdminData();
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    const tab = (location.state as { defaultTab?: TabId } | null)?.defaultTab;
    if (tab && sidebarItems.some((s) => s.id === tab)) {
      setActiveTab(tab);
    }
  }, [location.state]);

  useEffect(() => {
    syncCatalogToAdminProducts(SHOP_CATALOG);
    refresh();
  }, [refresh]);

  const totalBookings = bookings.length;
  const revenue = getTotalRevenue(bookings);
  const pending = bookings.filter((b) => b.status === "pending").length;
  const monthlyChart = useMemo(() => getMonthlyOrderStats(bookings), [bookings]);
  const pieMix = useMemo(() => getProductMixForPie(bookings), [bookings]);
  const stockOverviewProducts = useMemo(
    () =>
      products.map((p) => ({
        id: p.id,
        name: p.name,
        category: effectiveShopCategorySlug(p),
        stock: p.stock,
        updatedAt: p.updatedAt,
      })),
    [products],
  );
  const recent = bookings.slice(0, 8);

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="casashop-admin min-h-screen font-sans antialiased">
      <motion.aside
        animate={{ width: collapsed ? 72 : 240 }}
        className="fixed bottom-0 left-0 top-0 z-40 flex flex-col border-r border-border bg-card"
      >
        <div className="flex h-16 items-center gap-2 border-b border-border px-4">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <ShoppingBag className="h-5 w-5 text-primary" strokeWidth={2.25} />
          </div>
          {!collapsed && (
            <span className="font-display text-lg font-bold tracking-wide text-foreground">
              CASA<span className="text-primary">SHOP</span>
            </span>
          )}
        </div>
        <nav className="flex-1 space-y-1 px-2 py-4">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg py-2.5 pl-3 pr-3 text-sm transition-colors",
                activeTab === item.id
                  ? "border-l-2 border-primary bg-primary/10 font-semibold text-primary"
                  : "border-l-2 border-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span>{TAB_LABELS[item.id][lang]}</span>}
            </button>
          ))}
        </nav>
        <div className="space-y-1 border-t border-border p-2">
          <button
            type="button"
            onClick={() => {
              logoutAdmin();
              navigate("/admin/login", { replace: true });
              toast.success("Déconnexion");
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-red-400"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!collapsed && (
              <span>
                {lang === "fr" ? "Déconnexion" : lang === "ar" ? "خروج" : "Log out"}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="flex w-full items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </motion.aside>

      <main
        className="min-h-screen transition-all duration-300"
        style={{ marginLeft: collapsed ? 72 : 240 }}
      >
        <header className="flex h-16 items-center justify-between border-b border-border bg-background/90 px-6 backdrop-blur-md">
          <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
            {TAB_LABELS[activeTab][lang]}
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex rounded-full border border-border bg-muted p-0.5 text-xs font-medium">
              {(["fr", "en", "ar"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={cn(
                    "rounded-full px-3 py-1.5 uppercase tracking-wide transition-all",
                    lang === l
                      ? "bg-primary font-semibold text-on-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            <Link
              to="/"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {BACK_LINK[lang]}
            </Link>
          </div>
        </header>

        <div className="p-6">
          {activeTab === "overview" && (
            <OverviewSection
              totalBookings={totalBookings}
              revenue={revenue}
              pending={pending}
              fleetCount={products.length}
              monthlyChart={monthlyChart}
              pieMix={pieMix}
              recent={recent}
            />
          )}
          {activeTab === "categories" && <CategoriesSection onChanged={refresh} lang={lang} />}
          {activeTab === "optic" && <ProductsSection products={products} onChanged={refresh} />}
          {activeTab === "stock" && (
            <div className="mx-auto max-w-6xl">
              <StockOverviewWidget
                products={stockOverviewProducts}
                onAdjustStock={(id, next) => {
                  updateAdminProduct(id, { stock: Math.max(0, Math.floor(next)) });
                  refresh();
                }}
                onRestock={() => setActiveTab("optic")}
              />
            </div>
          )}
          {activeTab === "bookings" && (
            <BookingsSection bookings={bookings} onChanged={refresh} lang={lang} />
          )}
          {activeTab === "customers" && (
            <CustomersSection
              derived={derivedCustomers}
              manual={manualCustomers}
              bookings={bookings}
              onChanged={refresh}
            />
          )}
          {activeTab === "analytics" && <AnalyticsSection bookings={bookings} />}
          {activeTab === "facture" && <InvoiceFactureSection bookings={bookings} lang={lang} />}
        </div>
      </main>
    </div>
  );
}

function OverviewSection({
  totalBookings,
  revenue,
  pending,
  fleetCount,
  monthlyChart,
  pieMix,
  recent,
}: {
  totalBookings: number;
  revenue: number;
  pending: number;
  fleetCount: number;
  monthlyChart: ReturnType<typeof getMonthlyOrderStats>;
  pieMix: ReturnType<typeof getProductMixForPie>;
  recent: CheckoutBooking[];
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard tone="blue" icon={CalendarCheck} label="Total commandes" value={String(totalBookings)} />
        <StatCard
          tone="emerald"
          icon={DollarSign}
          label="Chiffre d'affaires (hors annulés)"
          value={formatDT(revenue)}
        />
        <StatCard tone="violet" icon={Activity} label="En attente" value={String(pending)} />
        <StatCard
          tone="amber"
          icon={Package}
          label="Références catalogue"
          value={String(fleetCount)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="casashop-admin-card p-5">
          <h3 className="casashop-admin-title">Revenus (12 derniers mois)</h3>
          <p className="casashop-admin-subtitle mb-4">
            Basé sur les commandes enregistrées depuis le panier.
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyChart}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={ACCENT_BRAND} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={ACCENT_BRAND} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} angle={-35} textAnchor="end" height={56} />
              <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `${v} DT`} />
              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(value: number, name: string) =>
                  name === "revenue" ? [formatDT(value), "Revenus"] : [value, "Commandes"]
                }
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="revenue"
                stroke={ACCENT_BRAND}
                fill="url(#colorRev)"
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="casashop-admin-card p-5">
          <h3 className="casashop-admin-title">Commandes par produit</h3>
          <p className="casashop-admin-subtitle mb-4">
            Répartition des articles (quantités) sur les commandes.
          </p>
          {pieMix.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">Aucune donnée.</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={pieMix}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {pieMix.map((entry, index) => (
                      <Cell key={`${entry.name}-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                {pieMix.map((t) => (
                  <div key={t.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="h-2 w-2 rounded-full" style={{ background: t.color }} />
                    {t.name} ({t.value})
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="overflow-hidden casashop-admin-card">
        <div className="border-b border-border p-5">
          <h3 className="casashop-admin-title">Commandes récentes</h3>
          <p className="casashop-admin-subtitle mt-1">Depuis le formulaire panier du site</p>
        </div>
        <div className="overflow-x-auto">
          {recent.length === 0 ? (
            <p className="p-8 text-center text-sm text-muted-foreground">
              Aucune commande pour le moment.
            </p>
          ) : (
            <table className="w-full min-w-[900px] text-xs">
              <thead>
                <tr className="border-b border-border bg-muted">
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-muted-foreground">
                    ID
                  </th>
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-muted-foreground">
                    Nom
                  </th>
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-muted-foreground">
                    Téléphone
                  </th>
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-muted-foreground">
                    Articles
                  </th>
                  <th className="p-3 text-left font-medium uppercase tracking-wide text-muted-foreground">
                    Statut
                  </th>
                  <th className="p-3 text-right font-medium uppercase tracking-wide text-muted-foreground">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {recent.map((b) => (
                  <tr key={b.id} className="border-b border-border transition-colors hover:bg-muted">
                    <td className="p-3 font-mono text-primary">{b.id}</td>
                    <td className="p-3 text-foreground">{b.customerName}</td>
                    <td className="p-3 text-muted-foreground">{b.phone}</td>
                    <td className="max-w-[200px] p-3 text-muted-foreground">
                      {b.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                    </td>
                    <td className="p-3">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-medium capitalize",
                          statusColors[b.status],
                        )}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="p-3 text-right font-semibold text-foreground">
                      {formatDT(b.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

const statToneIcon: Record<"blue" | "emerald" | "violet" | "amber", string> = {
  blue: "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/20",
  emerald: "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/20",
  violet: "bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/20",
  amber: "bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/20",
};

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  tone: keyof typeof statToneIcon;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="casashop-admin-card p-5 shadow-[var(--shadow-card)]"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", statToneIcon[tone])}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
          live
        </span>
      </div>
      <p className="font-display text-3xl font-bold tracking-tight text-foreground">{value}</p>
      <p className="mt-1.5 text-xs leading-snug text-muted-foreground">{label}</p>
    </motion.div>
  );
}

function CategoriesSection({ onChanged, lang }: { onChanged: () => void; lang: Lang }) {
  const [rows, setRows] = useState(() => getCustomShopCategories());
  const [slug, setSlug] = useState("");
  const [labelFr, setLabelFr] = useState("");
  const [labelEn, setLabelEn] = useState("");
  const [labelAr, setLabelAr] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const sync = () => setRows(getCustomShopCategories());
    window.addEventListener("casashop-admin-storage", sync);
    return () => window.removeEventListener("casashop-admin-storage", sync);
  }, []);

  const errDup =
    lang === "en"
      ? "Invalid or duplicate slug."
      : lang === "ar"
        ? "معرّف غير صالح أو مكرر."
        : "Slug invalide ou déjà utilisé.";

  const onAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const added = addCustomShopCategory({
      slug,
      labelFr: labelFr.trim(),
      labelEn: labelEn.trim() || labelFr.trim(),
      labelAr: labelAr.trim() || labelFr.trim(),
    });
    if (!added) {
      toast.error(errDup);
      return;
    }
    toast.success(lang === "en" ? "Category added." : lang === "ar" ? "تمت إضافة القسم." : "Catégorie ajoutée.");
    setSlug("");
    setLabelFr("");
    setLabelEn("");
    setLabelAr("");
    setRows(getCustomShopCategories());
    onChanged();
  };

  const onAiLabels = async () => {
    const s = slug.trim();
    if (!s && !labelFr.trim()) {
      toast.error(
        lang === "en"
          ? "Enter a slug or French label first."
          : lang === "ar"
            ? "أدخل المعرّف أو التسمية الفرنسية أولاً."
            : "Saisissez d’abord un slug ou un libellé FR.",
      );
      return;
    }
    setAiLoading(true);
    try {
      const triplet = await translateShopCategoryLabelsFromSlug(s || labelFr, labelFr.trim() || undefined);
      setLabelFr(triplet.labelFr);
      setLabelEn(triplet.labelEn);
      setLabelAr(triplet.labelAr);
      toast.success(
        lang === "en"
          ? "EN / AR labels generated. Review then add the category."
          : lang === "ar"
            ? "تم إنشاء التسميات الإنجليزية والعربية."
            : "Libellés EN / AR générés. Vérifiez puis ajoutez le rayon.",
      );
    } catch {
      toast.error(
        lang === "en"
          ? "Translation failed. Try again or fill labels manually."
          : lang === "ar"
            ? "فشل الترجمة."
            : "Échec de la traduction. Réessayez ou saisissez les libellés à la main.",
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="casashop-admin-card p-5">
        <h3 className="casashop-admin-title">Rayons par défaut</h3>
        <p className="casashop-admin-subtitle mb-3">
          Catégories boutique : salon, salle-a-manger, chambre, eclairage, decoration.
        </p>
        <div className="flex flex-wrap gap-2">
          {BUILTIN_SHOP_CATEGORY_SLUGS.map((s) => (
            <span
              key={s}
              className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-foreground"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="casashop-admin-card p-5">
        <h3 className="casashop-admin-title">Ajouter un rayon</h3>
        <p className="casashop-admin-subtitle mb-4">
          Ex. <code className="text-primary">promo</code> — libellés FR / EN / AR. Le bouton{" "}
          <Sparkles className="inline h-3.5 w-3.5 text-primary" /> remplit EN et AR à partir du slug
          ou du libellé FR.
        </p>
        <form onSubmit={onAdd} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="grid gap-1.5">
            <Label className="text-foreground">Slug (URL)</Label>
            <div className="flex gap-2">
              <Input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="ex: promo"
                required
                className="min-w-0 flex-1 border-border bg-background text-foreground"
              />
              <Button
                type="button"
                variant="outline"
                disabled={aiLoading || (!slug.trim() && !labelFr.trim())}
                onClick={onAiLabels}
                className="shrink-0 border-primary/40 bg-primary/10 px-3 text-primary hover:bg-primary/20"
                title={
                  lang === "en"
                    ? "AI: fill EN / AR from slug or FR label"
                    : lang === "ar"
                      ? "ذكاء اصطناعي: تعبئة الإنجليزية والعربية"
                      : "IA : remplir EN / AR depuis le slug ou le FR"
                }
              >
                {aiLoading ? (
                  <span className="text-xs font-medium text-foreground">…</span>
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label className="text-foreground">Libellé FR</Label>
            <Input
              value={labelFr}
              onChange={(e) => setLabelFr(e.target.value)}
              required
              className="border-border bg-background text-foreground"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-foreground">Libellé EN</Label>
            <Input
              value={labelEn}
              onChange={(e) => setLabelEn(e.target.value)}
              className="border-border bg-background text-foreground"
            />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-foreground">Libellé AR</Label>
            <Input
              value={labelAr}
              onChange={(e) => setLabelAr(e.target.value)}
              className="border-border bg-background text-foreground"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <Button type="submit" className="bg-primary font-semibold text-on-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              {lang === "en" ? "Add category" : lang === "ar" ? "إضافة قسم" : "Ajouter le rayon"}
            </Button>
          </div>
        </form>
      </div>

      <div className="casashop-admin-card overflow-hidden">
        <div className="border-b border-border bg-muted px-4 py-3">
          <h3 className="casashop-admin-title">Rayons personnalisés</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="p-3">Slug</th>
              <th className="p-3">FR</th>
              <th className="p-3">EN</th>
              <th className="p-3">AR</th>
              <th className="p-3 text-right"> </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.slug} className="border-b border-border">
                <td className="p-3 font-mono text-primary">{r.slug}</td>
                <td className="p-3 text-foreground">{r.labelFr}</td>
                <td className="p-3 text-foreground">{r.labelEn}</td>
                <td className="p-3 text-foreground">{r.labelAr}</td>
                <td className="p-3 text-right">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-red-500/40 text-red-400 hover:bg-red-500/10"
                    onClick={() => {
                      if (!confirm(`Supprimer le rayon « ${r.slug} » ?`)) return;
                      deleteCustomShopCategory(r.slug);
                      toast.success(lang === "en" ? "Deleted." : "Supprimé.");
                      setRows(getCustomShopCategories());
                      onChanged();
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="p-6 text-center text-sm text-muted-foreground">Aucun rayon personnalisé.</p>
        )}
      </div>
    </div>
  );
}

function ProductsSection({
  products,
  onChanged,
}: {
  products: AdminProduct[];
  onChanged: () => void;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [shopSlugs, setShopSlugs] = useState(() => listAllShopCategorySlugs());
  const [form, setForm] = useState({
    name: "",
    brand: "",
    sku: "",
    category: "salon",
    shopCategorySlug: "salon",
    hidePrice: false,
    price: "",
    stock: "",
    image: "",
  });
  const [photoData, setPhotoData] = useState("");

  useEffect(() => {
    const r = () => setShopSlugs(listAllShopCategorySlugs());
    window.addEventListener("casashop-admin-storage", r);
    return () => window.removeEventListener("casashop-admin-storage", r);
  }, []);

  const shopSlugLabel = (slug: string) => {
    if (CATEGORY_LABELS[slug]) return `${CATEGORY_LABELS[slug]} (${slug})`;
    const c = getCustomShopCategories().find((x) => x.slug === slug);
    return c ? `${c.labelFr} (${slug})` : slug;
  };

  const reset = () => {
    setEditing(null);
    setPhotoData("");
    setForm({
      name: "",
      brand: "",
      sku: "",
      category: "salon",
      shopCategorySlug: "salon",
      hidePrice: false,
      price: "",
      stock: "",
      image: "",
    });
    if (fileRef.current) fileRef.current.value = "";
  };

  const openNew = () => {
    reset();
    setOpen(true);
  };

  const openEdit = (p: AdminProduct) => {
    setEditing(p);
    setForm({
      name: p.name,
      brand: p.brand,
      sku: p.sku,
      category: p.category,
      shopCategorySlug: effectiveShopCategorySlug(p),
      hidePrice: Boolean(p.hidePrice),
      price: String(p.price),
      stock: String(p.stock),
      image: p.image.startsWith("data:") ? "" : p.image,
    });
    setPhotoData(p.image.startsWith("data:") ? p.image : "");
    setOpen(true);
  };

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return products;
    return products.filter((p) => `${p.brand} ${p.name} ${p.sku}`.toLowerCase().includes(s));
  }, [products, q]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!form.name.trim() || !form.brand.trim() || !form.sku.trim()) {
      toast.error("Champs requis");
      return;
    }
    if (Number.isNaN(price) || price <= 0 || Number.isNaN(stock) || stock < 0) {
      toast.error("Prix ou stock invalide");
      return;
    }
    const img = photoData || form.image.trim();
    if (!img) {
      toast.error("Ajoutez une image (fichier ou URL)");
      return;
    }
    if (editing) {
      updateAdminProduct(editing.id, {
        name: form.name.trim(),
        brand: form.brand.trim(),
        sku: form.sku.trim(),
        category: form.category,
        shopCategorySlug: form.shopCategorySlug,
        hidePrice: form.hidePrice,
        price,
        stock,
        image: img,
      });
      toast.success("Produit mis à jour");
    } else {
      addAdminProduct({
        name: form.name.trim(),
        brand: form.brand.trim(),
        sku: form.sku.trim(),
        category: form.category,
        shopCategorySlug: form.shopCategorySlug,
        hidePrice: form.hidePrice,
        price,
        stock,
        image: img,
      });
      toast.success("Produit ajouté");
    }
    setOpen(false);
    reset();
    onChanged();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un produit, une marque, SKU…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="border-border bg-muted pl-10 text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <Button
          type="button"
          className="gap-2 bg-primary font-semibold text-on-primary shadow-sm hover:bg-primary/90"
          onClick={openNew}
        >
          <Plus className="h-4 w-4" />
          Nouveau produit
        </Button>
      </div>

      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) reset();
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card p-6 text-foreground shadow-2xl sm:max-w-lg">
          <form onSubmit={onSubmit}>
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold tracking-tight text-foreground">
                {editing ? "Modifier le produit" : "Nouveau produit"}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Catalogue meubles — stock local (navigateur).
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 py-4">
              <div className="grid gap-1.5">
                <Label>Marque</Label>
                <Input
                  value={form.brand}
                  onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
                  required
                  className="border-border bg-background"
                />
              </div>
              <div className="grid gap-1.5">
                <Label>Nom / modèle</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                  className="border-border bg-background"
                />
              </div>
              <div className="grid gap-1.5">
                <Label>SKU</Label>
                <Input
                  value={form.sku}
                  onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
                  required
                  className="border-border bg-background"
                />
              </div>
              <div className="grid gap-1.5">
                <Label>Rayon boutique</Label>
                <Select
                  value={form.shopCategorySlug}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, shopCategorySlug: v, category: v }))
                  }
                >
                  <SelectTrigger className="border-border bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-popover">
                    {shopSlugs.map((s) => (
                      <SelectItem key={s} value={s}>
                        {shopSlugLabel(s)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2">
                <div>
                  <Label>Masquer le prix sur le site</Label>
                  <p className="text-xs text-muted-foreground">Affichage catalogue uniquement.</p>
                </div>
                <Switch
                  checked={form.hidePrice}
                  onCheckedChange={(v) => setForm((f) => ({ ...f, hidePrice: v }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-1.5">
                  <Label>Prix (DT)</Label>
                  <Input
                    type="number"
                    min={0}
                    step={0.01}
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    required
                    className="border-border bg-background"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label>Stock</Label>
                  <Input
                    type="number"
                    min={0}
                    value={form.stock}
                    onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                    required
                    className="border-border bg-background"
                  />
                </div>
              </div>
              <div className="grid gap-1.5">
                <Label>Image</Label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      setPhotoData(String(reader.result || ""));
                      setForm((f) => ({ ...f, image: "" }));
                    };
                    reader.readAsDataURL(file);
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileRef.current?.click()}
                  className="border-border bg-background"
                >
                  Importer une image
                </Button>
                <Input
                  placeholder="Ou URL https://…"
                  value={form.image}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, image: e.target.value }));
                    if (e.target.value.trim()) setPhotoData("");
                  }}
                  className="border-border bg-background"
                />
                {(photoData || form.image) && (
                  <img
                    src={photoData || form.image}
                    alt=""
                    className="mt-2 max-h-32 rounded-md object-contain ring-1 ring-border"
                  />
                )}
              </div>
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Annuler
              </Button>
              <Button type="submit" className="bg-primary font-semibold text-on-primary hover:bg-primary/90">
                {editing ? "Enregistrer" : "Ajouter"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <div className="overflow-hidden casashop-admin-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted">
                <th className="p-4 text-left font-medium text-muted-foreground">Produit</th>
                <th className="p-4 text-left font-medium text-muted-foreground">Rayon</th>
                <th className="p-4 text-left font-medium text-muted-foreground">Prix</th>
                <th className="p-4 text-left font-medium text-muted-foreground">Stock</th>
                <th className="p-4 text-right font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border hover:bg-muted">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image}
                        alt=""
                        className="h-10 w-16 rounded-md object-cover ring-1 ring-border"
                      />
                      <div>
                        <p className="font-semibold text-foreground">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.brand}</p>
                        <p className="text-[11px] text-muted-foreground">{p.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-xs text-muted-foreground">
                    {effectiveShopCategorySlug(p)}
                  </td>
                  <td className="p-4 font-semibold tabular-nums text-primary">
                    {p.hidePrice ? (
                      <span className="text-muted-foreground">Masqué</span>
                    ) : (
                      formatDT(p.price)
                    )}
                  </td>
                  <td className="p-4">{p.stock}</td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      className="rounded-lg p-2 hover:bg-muted"
                      onClick={() => openEdit(p)}
                      title="Modifier"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                      onClick={() => {
                        if (!confirm(`Supprimer « ${p.name} » ?`)) return;
                        deleteAdminProduct(p.id);
                        toast.success("Produit supprimé");
                        onChanged();
                      }}
                      title="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="p-8 text-center text-sm text-muted-foreground">Aucun produit.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const BOOKING_FILTERS: Array<"all" | BookingStatus> = [
  "all",
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

function BookingsSection({
  bookings,
  onChanged,
  lang,
}: {
  bookings: CheckoutBooking[];
  onChanged: () => void;
  lang: Lang;
}) {
  const [filter, setFilter] = useState<"all" | BookingStatus>("all");
  const filtered = useMemo(() => {
    if (filter === "all") return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  return (
    <div className="casashop-admin-card">
      <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="casashop-admin-title">Toutes les commandes</h3>
          <p className="casashop-admin-subtitle">Enregistrées depuis le panier du site.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-border bg-background"
            onClick={() => {
              downloadBookingsExportCsv(bookings, lang);
              toast.success(lang === "en" ? "CSV exported" : "Export CSV généré");
            }}
          >
            <FileDown className="mr-1.5 h-4 w-4" />
            {lang === "en" ? "Export all" : lang === "ar" ? "تصدير الكل" : "Exporter tout"}
          </Button>
          {BOOKING_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium capitalize",
                filter === s
                  ? "bg-primary font-medium text-on-primary"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4 p-4">
        {filtered.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">Aucune commande pour ce filtre.</p>
        ) : (
          filtered.map((b) => (
            <div key={b.id} className="rounded-xl border border-border bg-card p-5">
              <div className="mb-4 flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-sm font-semibold text-primary">{b.id}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Reçu le {formatReceivedAt(b.createdAt)} · Total{" "}
                    <span className="font-semibold text-foreground">{formatDT(b.total)}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground">Statut</span>
                  <Select
                    value={b.status}
                    onValueChange={(v) => {
                      updateBookingStatus(b.id, v as BookingStatus);
                      toast.success("Statut mis à jour");
                      onChanged();
                    }}
                  >
                    <SelectTrigger className="h-9 w-[160px] text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">pending</SelectItem>
                      <SelectItem value="confirmed">confirmed</SelectItem>
                      <SelectItem value="completed">completed</SelectItem>
                      <SelectItem value="cancelled">cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="text-destructive"
                    onClick={() => {
                      deleteBooking(b.id);
                      toast.success("Commande supprimée");
                      onChanged();
                    }}
                  >
                    <Trash2 className="mr-1 h-4 w-4" />
                    Supprimer
                  </Button>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-xs text-muted-foreground">Nom complet</p>
                  <p className="text-sm">{b.customerName}</p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Mail className="h-3.5 w-3.5" /> E-mail
                  </p>
                  <p className="text-sm text-primary">{b.email || "—"}</p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" /> Téléphone
                  </p>
                  <p className="text-sm">{b.phone}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> Adresse
                  </p>
                  <p className="text-sm">{b.address}</p>
                </div>
              </div>
              <div className="mt-4 border-t border-border pt-4">
                <p className="mb-2 text-xs font-semibold text-muted-foreground">Articles</p>
                <ul className="space-y-1 text-sm">
                  {b.items.map((line) => (
                    <li key={`${b.id}-${line.id}-${line.name}`}>
                      {line.quantity} × {line.name} — {formatDT(line.unitPrice * line.quantity)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function CustomersSection({
  derived,
  manual,
  bookings,
  onChanged,
}: {
  derived: ReturnType<typeof import("@/lib/casashopAdminStorage").deriveCustomersFromBookings>;
  manual: import("@/lib/casashopAdminStorage").ManualCustomer[];
  bookings: CheckoutBooking[];
  onChanged: () => void;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [profileTarget, setProfileTarget] = useState<
    | { kind: "manual"; manualId: string }
    | { kind: "derived"; derivedKey: string }
    | null
  >(null);

  const rows = useMemo(() => {
    const fromCheckout = derived.map((c) => ({
      id: `ck-${c.key}`,
      derivedKey: c.key,
      name: c.name,
      email: c.email || "—",
      phone: c.phone,
      address: c.address || "—",
      source: "Commande",
      bookings: c.bookingCount,
      joined: c.joined,
      isManual: false,
      manualId: undefined as string | undefined,
    }));
    const fromManual = manual.map((m) => ({
      id: m.id,
      derivedKey: undefined as string | undefined,
      name: m.name,
      email: m.email,
      phone: m.phone,
      address: m.address || "—",
      source: "Manuel",
      bookings: 0,
      joined: m.createdAt.slice(0, 10),
      isManual: true,
      manualId: m.id,
    }));
    const merged = [...fromManual, ...fromCheckout];
    const s = q.trim().toLowerCase();
    if (!s) return merged;
    return merged.filter(
      (r) =>
        r.name.toLowerCase().includes(s) ||
        r.email.toLowerCase().includes(s) ||
        String(r.phone).toLowerCase().includes(s),
    );
  }, [derived, manual, q]);

  const profile = useMemo<CustomerProfile | null>(() => {
    if (!profileTarget) return null;
    if (profileTarget.kind === "manual") {
      return getCustomerProfileForManual(profileTarget.manualId, bookings);
    }
    return getCustomerProfileForDerivedKey(profileTarget.derivedKey, bookings);
  }, [profileTarget, bookings]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addManualCustomer({ name, email, phone, address: address || undefined });
    toast.success("Client ajouté");
    setOpen(false);
    setName("");
    setEmail("");
    setPhone("");
    setAddress("");
    onChanged();
  };

  return (
    <div className="space-y-6">
      <div className="casashop-admin-card">
        <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="casashop-admin-title">Clients</h3>
            <p className="casashop-admin-subtitle">
              Clients issus des commandes en ligne + saisie manuelle.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full border-border bg-muted pl-10 sm:w-56"
              />
            </div>
            <Button
              type="button"
              className="gap-2 bg-primary font-semibold text-on-primary hover:bg-primary/90"
              onClick={() => setOpen(true)}
            >
              <Plus className="h-4 w-4" />
              Nouveau client
            </Button>
          </div>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="border-border bg-card p-6 text-foreground sm:max-w-lg">
            <form onSubmit={submit}>
              <DialogHeader>
                <DialogTitle>Nouveau client</DialogTitle>
                <DialogDescription>Ajoutez un contact manuel (localStorage).</DialogDescription>
              </DialogHeader>
              <div className="grid gap-3 py-4">
                <div className="grid gap-1.5">
                  <Label>Nom</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} required className="border-border bg-background" />
                </div>
                <div className="grid gap-1.5">
                  <Label>E-mail</Label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="border-border bg-background" />
                </div>
                <div className="grid gap-1.5">
                  <Label>Téléphone</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} required className="border-border bg-background" />
                </div>
                <div className="grid gap-1.5">
                  <Label>Adresse</Label>
                  <Input value={address} onChange={(e) => setAddress(e.target.value)} className="border-border bg-background" />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit" className="bg-primary text-on-primary hover:bg-primary/90">
                  Enregistrer
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted">
                <th className="p-4 text-left font-medium text-muted-foreground">Customer</th>
                <th className="p-4 text-left font-medium text-muted-foreground">Adresse</th>
                <th className="p-4 text-left font-medium text-muted-foreground">Source</th>
                <th className="p-4 text-left font-medium text-muted-foreground">Commandes</th>
                <th className="p-4 text-left font-medium text-muted-foreground">Joined</th>
                <th className="p-4 text-right font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const openProfile = () => {
                  if (r.isManual && r.manualId) {
                    setProfileTarget({ kind: "manual", manualId: r.manualId });
                  } else if (r.derivedKey) {
                    setProfileTarget({ kind: "derived", derivedKey: r.derivedKey });
                  }
                };
                return (
                  <tr key={r.id} className="border-b border-border hover:bg-muted">
                    <td className="p-4">
                      <button type="button" onClick={openProfile} className="text-left hover:text-primary">
                        <p className="font-semibold text-foreground">{r.name}</p>
                        <p className="text-xs text-muted-foreground">{r.email}</p>
                        {r.phone ? <p className="text-xs text-muted-foreground">{r.phone}</p> : null}
                      </button>
                    </td>
                    <td className="max-w-[200px] p-4 text-xs text-muted-foreground">{r.address}</td>
                    <td className="p-4 text-muted-foreground">{r.source}</td>
                    <td className="p-4">{r.bookings}</td>
                    <td className="whitespace-nowrap p-4 text-muted-foreground">{r.joined}</td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={openProfile}
                          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1.5 text-xs font-medium"
                        >
                          Profil
                        </button>
                        {r.isManual && r.manualId ? (
                          <button
                            type="button"
                            className="rounded-md p-1.5 text-destructive hover:bg-destructive/10"
                            onClick={() => {
                              deleteManualCustomer(r.manualId!);
                              toast.success("Client supprimé");
                              onChanged();
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <ClientProfileDialog
        profile={profile}
        open={!!profileTarget}
        onOpenChange={(o) => {
          if (!o) setProfileTarget(null);
        }}
        onChanged={onChanged}
      />
    </div>
  );
}

function ClientProfileDialog({
  profile,
  open,
  onOpenChange,
  onChanged,
}: {
  profile: CustomerProfile | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        address: profile.address,
        notes: profile.notes,
      });
      setEditing(false);
    }
  }, [profile]);

  const initials =
    (profile?.name || "?")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("") || "?";

  const canEdit = profile?.source === "manual" && !!profile.manualId;

  const handleSave = () => {
    if (!profile?.manualId) return;
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error("Nom, e-mail et téléphone sont requis");
      return;
    }
    updateManualCustomer(profile.manualId, {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim() || undefined,
      notes: form.notes.trim() || undefined,
    });
    toast.success("Profil mis à jour");
    setEditing(false);
    onChanged();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto border-border bg-background p-0 text-foreground shadow-2xl sm:max-w-3xl">
        {profile ? (
          <>
            <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-muted via-card to-background px-6 py-7">
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-2xl font-bold text-on-primary">
                    {initials}
                  </div>
                  <div className="space-y-1.5">
                    <DialogHeader className="space-y-1 p-0 text-left">
                      <DialogTitle className="text-2xl font-semibold tracking-tight">
                        {profile.name}
                      </DialogTitle>
                      <DialogDescription className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                            profile.source === "manual"
                              ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                              : "bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/20",
                          )}
                        >
                          {profile.source === "manual" ? (
                            <UserIcon className="h-3 w-3" />
                          ) : (
                            <ShoppingBag className="h-3 w-3" />
                          )}
                          {profile.source === "manual" ? "Client manuel" : "Client commande"}
                        </span>
                        <span>•</span>
                        <span>Inscrit le {profile.joined}</span>
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-muted-foreground">
                      {profile.email ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5" />
                          {profile.email}
                        </span>
                      ) : null}
                      {profile.phone ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5" />
                          {profile.phone}
                        </span>
                      ) : null}
                      {profile.address ? (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          {profile.address}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
                {canEdit ? (
                  <div className="flex shrink-0 gap-2">
                    {editing ? (
                      <>
                        <Button type="button" variant="outline" size="sm" onClick={() => setEditing(false)}>
                          Annuler
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          onClick={handleSave}
                          className="gap-1.5 bg-primary text-on-primary hover:bg-primary/90"
                        >
                          <Save className="h-3.5 w-3.5" />
                          Enregistrer
                        </Button>
                      </>
                    ) : (
                      <Button type="button" variant="outline" size="sm" onClick={() => setEditing(true)}>
                        <Pencil className="mr-1.5 h-3.5 w-3.5" />
                        Modifier
                      </Button>
                    )}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 px-6 pt-6 sm:grid-cols-4">
              <ProfileStatCard icon={<Receipt className="h-4 w-4" />} label="Commandes" value={String(profile.bookingCount)} />
              <ProfileStatCard icon={<DollarSign className="h-4 w-4" />} label="Total dépensé" value={formatDT(profile.totalSpentTND)} accent />
              <ProfileStatCard icon={<Activity className="h-4 w-4" />} label="Terminées" value={`${profile.paidBookings}`} hint={`${profile.pendingBookings} en attente`} />
              <ProfileStatCard
                icon={<CalendarCheck className="h-4 w-4" />}
                label="Dernière commande"
                value={profile.lastOrderAt ? formatReceivedAt(profile.lastOrderAt).split(",")[0] : "—"}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 px-6 pb-6 pt-6 lg:grid-cols-5">
              <div className="space-y-4 lg:col-span-2">
                <section className="rounded-xl border border-border bg-muted p-4">
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Coordonnées
                  </h4>
                  {editing && canEdit ? (
                    <div className="grid gap-3">
                      <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Nom" className="border-border bg-background" />
                      <Input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="E-mail" className="border-border bg-background" />
                      <Input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="Téléphone" className="border-border bg-background" />
                      <Input value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} placeholder="Adresse" className="border-border bg-background" />
                    </div>
                  ) : (
                    <ul className="space-y-2 text-sm">
                      <li>E-mail : {profile.email || "—"}</li>
                      <li>Tél. : {profile.phone || "—"}</li>
                      <li>Adresse : {profile.address || "—"}</li>
                    </ul>
                  )}
                </section>
                <section className="rounded-xl border border-border bg-muted p-4">
                  <h4 className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <StickyNote className="h-3.5 w-3.5" />
                    Notes internes
                  </h4>
                  {editing && canEdit ? (
                    <Textarea
                      value={form.notes}
                      onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                      rows={4}
                      className="resize-none border-border bg-background"
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {profile.notes || (canEdit ? "Aucune note." : "Aucune note (clients commandes).")}
                    </p>
                  )}
                </section>
              </div>

              <section className="rounded-xl border border-border bg-muted p-4 lg:col-span-3">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Historique des commandes
                </h4>
                {profile.bookings.length === 0 ? (
                  <p className="py-8 text-center text-sm text-muted-foreground">Aucune commande liée.</p>
                ) : (
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="text-left text-muted-foreground">
                        <th className="px-2 py-2">Réf.</th>
                        <th className="px-2 py-2">Date</th>
                        <th className="px-2 py-2">Statut</th>
                        <th className="px-2 py-2 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.bookings.map((b) => (
                        <tr key={b.id} className="border-t border-border">
                          <td className="px-2 py-2 font-mono text-muted-foreground">
                            {b.id.slice(-6).toUpperCase()}
                          </td>
                          <td className="px-2 py-2">{formatReceivedAt(b.createdAt)}</td>
                          <td className="px-2 py-2">
                            <span className={cn("rounded-full px-2 py-0.5 capitalize", statusColors[b.status])}>
                              {b.status}
                            </span>
                          </td>
                          <td className="px-2 py-2 text-right font-semibold">{formatDT(b.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            </div>
          </>
        ) : (
          <div className="px-6 py-12 text-center text-sm text-muted-foreground">Profil introuvable.</div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ProfileStatCard({
  icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border p-3.5",
        accent ? "border-primary/25 bg-primary/[0.06]" : "border-border bg-muted",
      )}
    >
      <div
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-md",
          accent ? "bg-primary/15 text-primary" : "bg-muted text-foreground",
        )}
      >
        {icon}
      </div>
      <p className="mt-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={cn("mt-0.5 text-lg font-semibold tracking-tight", accent ? "text-primary" : "text-foreground")}>
        {value}
      </p>
      {hint ? <p className="text-[10px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

function AnalyticsSection({ bookings }: { bookings: CheckoutBooking[] }) {
  const monthly = useMemo(() => getMonthlyOrderStats(bookings), [bookings]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Données issues des commandes enregistrées (12 derniers mois). Revenus hors statut annulé.
      </p>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="casashop-admin-card p-5">
          <h3 className="casashop-admin-title">Tendances des commandes</h3>
          <p className="casashop-admin-subtitle mb-4">Nombre de commandes par mois.</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} angle={-35} textAnchor="end" height={56} />
              <YAxis stroke="#64748b" allowDecimals={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="bookings" name="bookings" fill="#a855f7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="casashop-admin-card p-5">
          <h3 className="casashop-admin-title">Évolution du chiffre d&apos;affaires</h3>
          <p className="casashop-admin-subtitle mb-4">Revenus cumulés par mois (hors annulés).</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} angle={-35} textAnchor="end" height={56} />
              <YAxis stroke="#64748b" tickFormatter={(v) => `${v} DT`} />
              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(v: number) => [formatDT(v), "Revenus"]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                name="revenue"
                stroke={ACCENT_BRAND}
                strokeWidth={2.5}
                dot={{ fill: ACCENT_BRAND, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
