"use client";

import { ThemeToggle } from "@/components/theme-toggle";

export default function Header() {
  return (
    <header className="flex h-14 w-full flex-row items-center justify-end border-b border-border bg-sidebar px-4 py-2">
      <ThemeToggle />
    </header>
  );
}
