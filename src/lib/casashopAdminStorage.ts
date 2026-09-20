import type { Product } from "@/data/products";
import { categories as builtinCategories } from "@/data/products";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type OrderLineItem = {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
};

export type CheckoutBooking = {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  items: OrderLineItem[];
  total: number;
  status: BookingStatus;
  createdAt: string;
};

export type AdminProduct = {
  id: string;
  name: string;
  brand: string;
  sku: string;
  category: string;
  shopCategorySlug: string;
  hidePrice: boolean;
  price: number;
  stock: number;
  image: string;
  collection?: string;
  description?: string;
  seededFromCatalog?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CustomShopCategory = {
  slug: string;
  labelFr: string;
  labelEn: string;
  labelAr: string;
};

export type ManualCustomer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  notes?: string;
  createdAt: string;
};

export type DerivedCustomer = {
  key: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  bookingCount: number;
  joined: string;
};

export type CustomerProfile = {
  source: "manual" | "order";
  manualId?: string;
  derivedKey?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  joined: string;
  bookingCount: number;
  totalSpentTND: number;
  paidBookings: number;
  pendingBookings: number;
  lastOrderAt: string | null;
  bookings: CheckoutBooking[];
};

const ORDERS_KEY = "casashop-admin-orders";
const PRODUCTS_KEY = "casashop-admin-products";
const CATEGORIES_KEY = "casashop-admin-categories";
const CUSTOMERS_KEY = "casashop-admin-customers";
export const ADMIN_STORAGE_EVENT = "casashop-admin-storage";

export const BUILTIN_SHOP_CATEGORY_SLUGS = builtinCategories.map((c) => c.slug);

function notify() {
  window.dispatchEvent(new Event(ADMIN_STORAGE_EVENT));
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
  notify();
}

/* ---------- Orders ---------- */

export function getOrders(): CheckoutBooking[] {
  const list = readJson<CheckoutBooking[]>(ORDERS_KEY, []);
  return [...list].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function addCheckoutOrder(input: {
  customerName: string;
  email?: string;
  phone: string;
  address: string;
  items: OrderLineItem[];
  total: number;
}): CheckoutBooking {
  const order: CheckoutBooking = {
    id: `CMD-${Date.now().toString(36).toUpperCase()}`,
    customerName: input.customerName.trim(),
    email: (input.email || "").trim(),
    phone: input.phone.trim(),
    address: input.address.trim(),
    items: input.items,
    total: input.total,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  const next = [order, ...getOrders()];
  writeJson(ORDERS_KEY, next);
  return order;
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  const next = getOrders().map((o) => (o.id === id ? { ...o, status } : o));
  writeJson(ORDERS_KEY, next);
}

export function deleteBooking(id: string) {
  writeJson(
    ORDERS_KEY,
    getOrders().filter((o) => o.id !== id),
  );
}

/* ---------- Categories ---------- */

export function getCustomShopCategories(): CustomShopCategory[] {
  return readJson<CustomShopCategory[]>(CATEGORIES_KEY, []);
}

export function listAllShopCategorySlugs(): string[] {
  const custom = getCustomShopCategories().map((c) => c.slug);
  return [...BUILTIN_SHOP_CATEGORY_SLUGS, ...custom];
}

export function addCustomShopCategory(input: {
  slug: string;
  labelFr: string;
  labelEn: string;
  labelAr: string;
}): CustomShopCategory | null {
  const slug = input.slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  if (!slug || BUILTIN_SHOP_CATEGORY_SLUGS.includes(slug)) return null;
  const existing = getCustomShopCategories();
  if (existing.some((c) => c.slug === slug)) return null;
  const row: CustomShopCategory = {
    slug,
    labelFr: input.labelFr.trim(),
    labelEn: input.labelEn.trim() || input.labelFr.trim(),
    labelAr: input.labelAr.trim() || input.labelFr.trim(),
  };
  writeJson(CATEGORIES_KEY, [...existing, row]);
  return row;
}

export function deleteCustomShopCategory(slug: string) {
  writeJson(
    CATEGORIES_KEY,
    getCustomShopCategories().filter((c) => c.slug !== slug),
  );
}

export function effectiveShopCategorySlug(p: AdminProduct): string {
  return p.shopCategorySlug || p.category || "salon";
}

/* ---------- Products ---------- */

export function getAdminProducts(): AdminProduct[] {
  return readJson<AdminProduct[]>(PRODUCTS_KEY, []);
}

export function syncCatalogToAdminProducts(catalog: Product[]) {
  const current = getAdminProducts();
  if (current.length > 0) {
    const missing = catalog.filter((p) => !current.some((c) => c.id === p.id));
    if (missing.length === 0) return;
    const now = new Date().toISOString();
    const extras: AdminProduct[] = missing.map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      sku: `CS-${p.id.padStart(4, "0")}`,
      category: p.category,
      shopCategorySlug: p.category,
      hidePrice: false,
      price: p.price,
      stock: p.inStock ? 10 : 0,
      image: p.image,
      collection: p.collection,
      description: p.description,
      seededFromCatalog: true,
      createdAt: now,
      updatedAt: now,
    }));
    writeJson(PRODUCTS_KEY, [...current, ...extras]);
    return;
  }

  const now = new Date().toISOString();
  const seeded: AdminProduct[] = catalog.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    sku: `CS-${p.id.padStart(4, "0")}`,
    category: p.category,
    shopCategorySlug: p.category,
    hidePrice: false,
    price: p.price,
    stock: p.inStock ? 10 : 0,
    image: p.image,
    collection: p.collection,
    description: p.description,
    seededFromCatalog: true,
    createdAt: now,
    updatedAt: now,
  }));
  writeJson(PRODUCTS_KEY, seeded);
}

export function addAdminProduct(
  input: Omit<AdminProduct, "id" | "createdAt" | "updatedAt" | "seededFromCatalog">,
): AdminProduct {
  const now = new Date().toISOString();
  const product: AdminProduct = {
    ...input,
    id: `p-${Date.now().toString(36)}`,
    seededFromCatalog: false,
    createdAt: now,
    updatedAt: now,
  };
  writeJson(PRODUCTS_KEY, [product, ...getAdminProducts()]);
  return product;
}

export function updateAdminProduct(id: string, patch: Partial<AdminProduct>) {
  const next = getAdminProducts().map((p) =>
    p.id === id
      ? {
          ...p,
          ...patch,
          id: p.id,
          seededFromCatalog: false,
          updatedAt: new Date().toISOString(),
        }
      : p,
  );
  writeJson(PRODUCTS_KEY, next);
}

export function deleteAdminProduct(id: string) {
  writeJson(
    PRODUCTS_KEY,
    getAdminProducts().filter((p) => p.id !== id),
  );
}

/* ---------- Customers ---------- */

export function getManualCustomers(): ManualCustomer[] {
  return readJson<ManualCustomer[]>(CUSTOMERS_KEY, []);
}

export function addManualCustomer(input: {
  name: string;
  email: string;
  phone: string;
  address?: string;
}): ManualCustomer {
  const row: ManualCustomer = {
    id: `mc-${Date.now().toString(36)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    address: input.address?.trim(),
    createdAt: new Date().toISOString(),
  };
  writeJson(CUSTOMERS_KEY, [row, ...getManualCustomers()]);
  return row;
}

export function updateManualCustomer(
  id: string,
  patch: Partial<Pick<ManualCustomer, "name" | "email" | "phone" | "address" | "notes">>,
) {
  const next = getManualCustomers().map((c) => (c.id === id ? { ...c, ...patch } : c));
  writeJson(CUSTOMERS_KEY, next);
}

export function deleteManualCustomer(id: string) {
  writeJson(
    CUSTOMERS_KEY,
    getManualCustomers().filter((c) => c.id !== id),
  );
}

export function deriveCustomersFromBookings(orders: CheckoutBooking[]): DerivedCustomer[] {
  const map = new Map<string, DerivedCustomer>();
  for (const o of orders) {
    const key = (o.email || o.phone || o.customerName).toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.bookingCount += 1;
      if (o.createdAt < existing.joined) existing.joined = o.createdAt.slice(0, 10);
      if (o.address) existing.address = o.address;
      if (o.email) existing.email = o.email;
    } else {
      map.set(key, {
        key,
        name: o.customerName,
        email: o.email || "",
        phone: o.phone,
        address: o.address || "",
        bookingCount: 1,
        joined: o.createdAt.slice(0, 10),
      });
    }
  }
  return Array.from(map.values());
}

function bookingsForContact(orders: CheckoutBooking[], email: string, phone: string) {
  const e = email.trim().toLowerCase();
  const p = phone.trim().toLowerCase();
  return orders.filter((o) => {
    const oe = (o.email || "").toLowerCase();
    const op = (o.phone || "").toLowerCase();
    return (e && oe === e) || (p && op === p);
  });
}

function buildProfile(
  base: {
    source: "manual" | "order";
    manualId?: string;
    derivedKey?: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    notes: string;
    joined: string;
  },
  bookings: CheckoutBooking[],
): CustomerProfile {
  const active = bookings.filter((b) => b.status !== "cancelled");
  const totalSpentTND = active.reduce((s, b) => s + b.total, 0);
  const paidBookings = bookings.filter((b) => b.status === "completed" || b.status === "confirmed").length;
  const pendingBookings = bookings.filter((b) => b.status === "pending").length;
  const lastOrderAt = bookings[0]?.createdAt ?? null;
  return {
    ...base,
    bookingCount: bookings.length,
    totalSpentTND,
    paidBookings,
    pendingBookings,
    lastOrderAt,
    bookings,
  };
}

export function getCustomerProfileForManual(
  manualId: string,
  orders: CheckoutBooking[],
): CustomerProfile | null {
  const m = getManualCustomers().find((c) => c.id === manualId);
  if (!m) return null;
  const bookings = bookingsForContact(orders, m.email, m.phone);
  return buildProfile(
    {
      source: "manual",
      manualId: m.id,
      name: m.name,
      email: m.email,
      phone: m.phone,
      address: m.address || "",
      notes: m.notes || "",
      joined: m.createdAt.slice(0, 10),
    },
    bookings,
  );
}

export function getCustomerProfileForDerivedKey(
  derivedKey: string,
  orders: CheckoutBooking[],
): CustomerProfile | null {
  const derived = deriveCustomersFromBookings(orders).find((c) => c.key === derivedKey);
  if (!derived) return null;
  const bookings = bookingsForContact(orders, derived.email, derived.phone);
  return buildProfile(
    {
      source: "order",
      derivedKey: derived.key,
      name: derived.name,
      email: derived.email,
      phone: derived.phone,
      address: derived.address,
      notes: "",
      joined: derived.joined,
    },
    bookings,
  );
}
