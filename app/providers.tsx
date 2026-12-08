"use client";

import { Suspense } from "react";
import NavigationLoader from "../src/components/NavigationLoader";

type ProvidersProps = {
  children: React.ReactNode;
};

export default function Providers({ children }: ProvidersProps) {
  return (
    <>
        {children}
        <Suspense fallback={null}><NavigationLoader /></Suspense>
    </>
  );
}

