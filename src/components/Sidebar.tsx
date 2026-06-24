"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  CalendarDays,
  Clock3,
  Bell,
  ClipboardCheck,
  User,
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Appointments",
    href: "/appointments",
    icon: CalendarDays,
  },
  {
    name: "History",
    href: "/history",
    icon: ClipboardCheck,
  },
  {
    name: "Queue",
    href: "/queue",
    icon: Clock3,
  },
  {
    name: "Notifications",
    href: "/notifications",
    icon: Bell,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: User,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 h-screen w-64 border-r bg-slate-900 text-white">
      <div className="border-b border-slate-700 p-6">
        <h2 className="text-xl font-bold">
          SHMS
        </h2>

        <p className="text-sm text-slate-400">
          Student Healthcare
        </p>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                    pathname === link.href
                      ? "bg-blue-600"
                      : "hover:bg-slate-800"
                  }`}
                >
                  <Icon size={20} />

                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}