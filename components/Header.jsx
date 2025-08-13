"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header({ isActive }) {
  const pathname = usePathname();

  const linkClass = (target) =>
    isActive === target
      ? "bg-blue-700 text-white px-4 py-2 rounded transition"
      : "bg-white text-blue-700 border border-blue-700 px-4 py-2 rounded transition hover:bg-blue-100";

  const textLinkClass = (target) =>
    isActive === target
      ? "text-blue-800 font-semibold"
      : "text-white hover:text-blue-300";

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
           <Link href='/'>SmartHostel </Link></h1>
        <nav className="space-x-4">
          <Link href="/#features" className={textLinkClass("features")}>
            Features
          </Link>
          <Link href="/#about" className={textLinkClass("about")}>
            About
          </Link>
          <Link href="/login" className={linkClass("login")}>
            Login
          </Link>
          <Link href="/register" className={linkClass("register")}>
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
