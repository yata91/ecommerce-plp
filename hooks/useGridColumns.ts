"use client";

import { useEffect, useState } from "react";

function getGridColumns(width: number) {
  if (width >= 1280) return 4;
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export function useGridColumns() {
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    const updateColumns = () => setColumns(getGridColumns(window.innerWidth));
    const frameId = window.requestAnimationFrame(updateColumns);

    window.addEventListener("resize", updateColumns);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateColumns);
    };
  }, []);

  return columns;
}
