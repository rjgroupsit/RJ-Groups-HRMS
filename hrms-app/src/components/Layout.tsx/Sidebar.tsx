
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  Wallet,
  Building2,
  Settings,
  ChevronDown,
  ChevronRight,
  X,
  BriefcaseBusiness,
} from "lucide-react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Employees",
    icon: Users,
    children: [
      { name: "All Employees", href: "/employees" },
      { name: "Add Employee", href: "/employees/add" },
      { name: "Departments", href: "/departments" },
      { name: "Designations", href: "/designations" },
    ],
  },
  {
    name: "Attendance",
    icon: CalendarCheck,
    children: [
      { name: "Daily Attendance", href: "/attendance" },
      { name: "Attendance Report", href: "/attendance/report" },
    ],
  },
  {
    name: "Leave Management",
    icon: CalendarDays,
    children: [
      { name: "Leave Requests", href: "/leave" },
      { name: "Leave Types", href: "/leave/types" },
    ],
  },
  {
    name: "Payroll",
    href: "/payroll",
    icon: Wallet,
  },
  {
    name: "Recruitment",
    href: "/recruitment",
    icon: BriefcaseBusiness,
  },
  {
    name: "Company",
    href: "/company",
    icon: Building2,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState("Employees");

  const toggleMenu = (name: string) => {
    setExpanded(expanded === name ? "" : name);
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

 <aside
  className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-[#5B4632] text-white transition-transform duration-300 shadow-xl lg:sticky lg:translate-x-0 ${
    open ? "translate-x-0" : "-translate-x-full"
  }`}
>
        {/* Logo */}
        {/* Logo */}

{/* Company Logo Section */}
<div className="relative flex flex-col items-center justify-center border-b border-white/10 px-5 py-6">

  {/* Company Logo */}
  <Image
    src="/images/logo/rj-groups-logo.png"
    alt="RJ Groups official company logo"
    width={1100}
    height={1200}
    priority
    className="mb-3 h-20 w-auto object-contain drop-shadow-[0_6px_18px_rgba(200,121,44,0.45)] sm:h-[88px] lg:h-[95px]"
  />

  {/* Company Name */}
  <h1 className="text-2xl font-bold text-[#E5B66A]">
    RJ Groups
  </h1>

  {/* Subtitle */}
  <p className="mt-1 text-xs text-gray-400">
    HR Management System
  </p>

</div>


        {/* Menu */}

        <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-5">

          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === pathname ||
              item.children?.some(
                (child) => child.href === pathname
              );

            const isExpanded = expanded === item.name;

            return (
              <div key={item.name}>
                {item.children ? (
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm transition ${
                    isActive
                    ? "bg-[#C8792C] text-white shadow-md"
                    : "text-[#F4D9A0] hover:bg-white/10"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={19} />
                      {item.name}
                    </span>

                    {isExpanded ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href!}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                      isActive
                        ? "bg-[#A95E20] text-white"
                        : "text-gray-300 hover:bg-white/10"
                    }`}
                  >
                    <Icon size={19} />
                    {item.name}
                  </Link>
                )}

                {/* Submenu */}
                {item.children && isExpanded && (
                  <div className="ml-6 mt-2 space-y-1 border-l border-white/20 pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onClose}
                        className={`block rounded-md px-3 py-2 text-sm transition ${
                          pathname === child.href
                        ? "bg-white/10 text-[#F4D9A0]"
                        : "text-white/70 hover:text-[#F4D9A0] hover:bg-white/5"
                        }`}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
      </nav>

        {/* Bottom */}
        <div className="border-t border-white/10 p-4">
          <p className="text-center text-xs text-gray-500">
            © 2026 RJ Groups
          </p>
        </div>
      
      </aside>
    </>
  );
}
