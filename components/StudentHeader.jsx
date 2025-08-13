"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HeaderStudent() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/student/dashboard" },
    { label: "Rooms", href: "/student/rooms" },
    { label: "Apply", href: "/student/apply" },
    { label: "Allocation", href: "/student/allocation" },
    { label: "Report Issue", href: "/student/report" },
    { label: "Requests", href: "/student/requests" },
    { label: "Notifications", href: "/student/notifications" },
  ];

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">SmartHostel</h1>
        <nav className="flex flex-wrap gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-2 rounded transition text-sm font-medium ${
                pathname === item.href
                  ? "bg-blue-800 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-blue-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
