"use client";

import { MotionConfig } from "framer-motion";
import { PrimeReactProvider } from "primereact/api";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PrimeReactProvider>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PrimeReactProvider>
  );
}
