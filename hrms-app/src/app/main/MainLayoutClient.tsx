"use client";

import { useState } from "react";
import Header from "@/src/components/Layout.tsx/Header";
import Sidebar from "@/src/components/Layout.tsx/Sidebar";

export default function MainLayoutClient({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 lg:flex">
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          open={open}
          onMenuClick={() => setOpen((current) => !current)}
        />

        <main className="flex-1 p-5 md:p-8">{children}</main>

        {footer}
      </div>
    </div>
  );
}
