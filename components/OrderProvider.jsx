"use client";
import { createContext, useContext, useEffect, useState } from "react";

const OrderContext = createContext(null);
const EMPTY = { quantities: {}, method: "pickup", name: "", phone: "", address: "", orderId: "" };
const KEY = "stvc-order";

export function OrderProvider({ children }) {
  const [order, setOrder] = useState(EMPTY);
  const [ready, setReady] = useState(false);

  // เก็บข้อมูลไว้ใน sessionStorage เพื่อไม่ให้หายเมื่อรีเฟรช
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) setOrder({ ...EMPTY, ...JSON.parse(saved) });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(KEY, JSON.stringify(order)); } catch {}
  }, [order, ready]);

  const update = (patch) => setOrder((o) => ({ ...o, ...patch }));
  const setQty = (id, value) =>
    setOrder((o) => ({ ...o, quantities: { ...o.quantities, [id]: value } }));
  const reset = () => setOrder(EMPTY);

  return (
    <OrderContext.Provider value={{ order, ready, update, setQty, reset }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => useContext(OrderContext);
