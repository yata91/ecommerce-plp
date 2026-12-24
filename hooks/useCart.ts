"use client";

import { useCallback, useState } from "react";

export function useCart() {
  const [itemCount, setItemCount] = useState(0);

  const addToCart = useCallback(() => {
    setItemCount((count) => count + 1);
  }, []);

  return { itemCount, addToCart };
}
