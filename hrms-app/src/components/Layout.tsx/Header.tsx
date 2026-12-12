
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Menu,
  Bell,
  LogOut,
  ChevronDown,
  User,
  Settings,
} from "lucide-react";

interface HeaderProps {
  open: boolean;
  onMenuClick: () => void;
}

export default function Header({ open, onMenuClick }: HeaderProps) {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    // Connect your authentication logout function here.
    // Example: await signOut();
    window.location.href = "/login";
  };

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[#806B56] bg-[#5B4632] px-4 shadow-md md:px-8">

        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="rounded-md p-2 text-[#F4D9A0] hover:bg-[#C8792C] lg:hidden"
        >
          <Menu size={22} />
        </button>

        {/* Branding */}
        <div>
          <h1 className="text-base font-bold tracking-wide text-[#F4D9A0]">
            RJ Groups HRMS
          </h1>
          <p className="hidden text-xs text-[#E7D6BD] sm:block">
            Human Resource Management System
          </p>
        </div>

        {/* Right Actions */}
        <div className="ml-auto flex items-center gap-3">

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfile(false);
              }}
              aria-label="Notifications"
              className="relative rounded-lg p-2 text-[#F4D9A0] transition hover:bg-[#C8792C]"
            >
              <Bell size={21} />

              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                3
              </span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 z-50 w-72 rounded-xl border border-[#E5D8C5] bg-white p-4 text-[#5B4632] shadow-xl">
                <h3 className="mb-3 font-semibold">
                  Notifications
                </h3>

                <div className="space-y-3 text-sm">
                  <p className="border-b pb-2">
                    <span className="font-medium">Leave Request</span>
                    <br />
                    New employee leave request received.
                  </p>

                  <p className="border-b pb-2">
                    <span className="font-medium">Attendance</span>
                    <br />
                    Attendance report is ready.
                  </p>

                  <p>
                    <span className="font-medium">Payroll</span>
                    <br />
                    Payroll processing reminder.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
              aria-expanded={showProfile}
              className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition hover:bg-[#806B56]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F4D9A0] bg-[#C8792C] text-white">
                <User size={20} />
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-[#F4D9A0]">
                  Admin
                </p>
                <p className="text-xs text-[#E7D6BD]">
                  Administrator
                </p>
              </div>

              <ChevronDown
                size={16}
                className="hidden text-[#F4D9A0] sm:block"
              />
            </button>

            {showProfile && (
              <div className="absolute right-0 top-12 z-50 w-52 rounded-xl border border-[#E5D8C5] bg-white p-2 text-[#5B4632] shadow-xl">

                <div className="border-b border-gray-100 px-3 py-2">
                  <p className="font-semibold">Admin</p>
                  <p className="text-xs text-gray-500">
                    admin@rjgroups.com
                  </p>
                </div>

                <a
                  href="/profile"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-[#F4D9A0]/40"
                >
                  <User size={17} />
                  My Profile
                </a>

                <a
                  href="/settings"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-[#F4D9A0]/40"
                >
                  <Settings size={17} />
                  Settings
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setShowProfile(false);
                    setShowLogout(true);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Logout Confirmation */}
      {showLogout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <LogOut size={23} />
            </div>

            <h2 className="text-lg font-bold text-[#5B4632]">
              Confirm Logout
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to logout from RJ Groups HRMS?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowLogout(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-[#C8792C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#A95E20]"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
