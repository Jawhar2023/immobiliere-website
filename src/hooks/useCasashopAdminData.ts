import { useCallback, useEffect, useState } from "react";
import {
  ADMIN_STORAGE_EVENT,
  deriveCustomersFromBookings,
  getAdminProducts,
  getManualCustomers,
  getOrders,
  type AdminProduct,
  type CheckoutBooking,
  type DerivedCustomer,
  type ManualCustomer,
} from "@/lib/casashopAdminStorage";

export function useCasashopAdminData() {
  const [orders, setOrders] = useState<CheckoutBooking[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [manualCustomers, setManualCustomers] = useState<ManualCustomer[]>([]);
  const [derivedCustomers, setDerivedCustomers] = useState<DerivedCustomer[]>([]);

  const refresh = useCallback(() => {
    const nextOrders = getOrders();
    setOrders(nextOrders);
    setProducts(getAdminProducts());
    setManualCustomers(getManualCustomers());
    setDerivedCustomers(deriveCustomersFromBookings(nextOrders));
  }, []);

  useEffect(() => {
    refresh();
    const onStorage = () => refresh();
    window.addEventListener(ADMIN_STORAGE_EVENT, onStorage);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(ADMIN_STORAGE_EVENT, onStorage);
      window.removeEventListener("storage", onStorage);
    };
  }, [refresh]);

  return {
    orders,
    bookings: orders,
    products,
    optics: products,
    manualCustomers,
    derivedCustomers,
    refresh,
  };
}
