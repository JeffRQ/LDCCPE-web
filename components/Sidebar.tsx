"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `block p-3 rounded-lg transition font-medium ${
      pathname === path
        ? "bg-[#b22222] text-white"
        : "text-[#14532d] hover:bg-yellow-100"
    }`;

  return (
    <aside className="w-64 bg-white min-h-screen border-r border-gray-200 p-4">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-[#14532d]">Menú principal</h2>
        <div className="w-16 h-1 bg-[#facc15] rounded mt-2" />
      </div>

      <nav className="space-y-3">
        <Link href="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>
        <Link href="/fields" className={linkClass("/fields")}>
          Canchas
        </Link>
        <Link href="/reservations" className={linkClass("/reservations")}>
          Reservas
        </Link>
      </nav>
    </aside>
  );
}