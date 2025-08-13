"use client";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-800 py-10 shadow">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <p className="text-sm">© {new Date().getFullYear()} <span className="font-semibold text-blue-600">SmartHostel System</span>. All rights reserved.</p>
        <p className="text-sm">Built by <span className="font-semibold text-blue-600">Jerome & Bosco</span></p>
      </div>
    </footer>
  );
}
