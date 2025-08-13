"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoomCard from "@/components/RoomCard";
import StatusBadge from "@/components/StatusBadge";
import NotificationItem from "@/components/NotificationItem";
import Button from "@/components/Button";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function StudentDashboard() {
  const studentName = "Jean Bosco";
  const allocationStatus = "approved";
  const roomDetails = {
    name: "Room 302",
    type: "Double",
    capacity: 2,
    available: false,
    hostel: "Kigali Block A"
  };

  const notifications = [
    { message: "Your room application has been approved.", time: "1 hour ago" },
    { message: "Maintenance request #421 resolved.", time: "Yesterday" },
  ];

  const pieData = [
    { name: "Approved", value: 8 },
    { name: "Pending", value: 4 },
    { name: "Rejected", value: 2 },
  ];

  const COLORS = ["#4ade80", "#facc15", "#f87171"];

  const barData = [
    { name: "Jan", issues: 3 },
    { name: "Feb", issues: 5 },
    { name: "Mar", issues: 2 },
    { name: "Apr", issues: 4 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header isActive="/student/dashboard" />

      <main className="flex-1 container mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome, {studentName} 👋</h2>

        {/* Allocation Status */}
        <section className="bg-white p-6 rounded shadow mb-10">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-700">Room Allocation Status</h3>
            <StatusBadge status={allocationStatus} />
          </div>
          <div className="mt-6">
            <RoomCard room={roomDetails} />
          </div>
        </section>

        {/* Charts */}
        <section className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-medium text-gray-700 mb-4">Room Application Status</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  label
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-medium text-gray-700 mb-4">Maintenance Issues per Month</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="issues" fill="#60a5fa" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Notifications */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Recent Notifications</h3>
          <div className="space-y-3">
            {notifications.map((note, index) => (
              <NotificationItem key={index} message={note.message} time={note.time} />
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded shadow text-center">
            <h4 className="text-lg font-medium text-gray-700 mb-2">Need a Room?</h4>
            <p className="text-sm text-gray-600 mb-4">Apply now and track your status.</p>
            <Button href="/student/apply-room">Apply for Room</Button>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <h4 className="text-lg font-medium text-gray-700 mb-2">Issue in Your Room?</h4>
            <p className="text-sm text-gray-600 mb-4">Report it to the maintenance team.</p>
            <Button href="/student/report-issue">Report Maintenance</Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
