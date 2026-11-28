"use client";

import dynamic from "next/dynamic";

const FloatingDock = dynamic(
  () => import("@/components/layout/floating-dock").then((m) => m.FloatingDock),
  { ssr: false, loading: () => null }
);

const CommandPalette = dynamic(
  () => import("@/components/layout/command-palette").then((m) => m.CommandPalette),
  { ssr: false, loading: () => null }
);

export function ClientWidgets() {
  return (
    <>
      <FloatingDock />
      <CommandPalette />
    </>
  );
}
