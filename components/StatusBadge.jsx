"use client";

export default function StatusBadge({ status }) {
  const colorMap = {
    pending: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    inprogress: "bg-blue-100 text-blue-700",
  };

  const formatted = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={`text-xs font-semibold px-3 py-1 rounded-full ${colorMap[status.toLowerCase()] || "bg-gray-100 text-gray-700"}`}
    >
      {formatted}
    </span>
  );
}
