"use client";

export default function NotificationItem({ message, time }) {
  return (
    <div className="bg-white shadow-sm border-l-4 border-blue-600 p-4 mb-3 rounded">
      <p className="text-gray-800 text-sm">{message}</p>
      <span className="text-xs text-gray-500 mt-1 block">{time}</span>
    </div>
  );
}
