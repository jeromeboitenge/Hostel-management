"use client";

import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Reusable Header */}
      <Header />

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center py-20 px-6 text-center bg-gradient-to-r from-blue-50 to-blue-100">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">Simplify Hostel Life</h2>
          <p className="text-lg text-gray-600 mb-6">
            Apply for rooms, track allocations, and report issues effortlessly.
          </p>
          <Link href="/register" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200">
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-12">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">Key Features</h3>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h4 className="text-xl font-semibold mb-2">🛏️ Online Room Application</h4>
            <p className="text-gray-600">Apply for available rooms directly through the system.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h4 className="text-xl font-semibold mb-2">🛠️ Maintenance Reporting</h4>
            <p className="text-gray-600">Easily report and track repairs for your assigned room.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h4 className="text-xl font-semibold mb-2">📈 Real-Time Updates</h4>
            <p className="text-gray-600">Get notified about room allocations and maintenance status.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-blue-50 py-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded shadow text-center">
              <h4 className="text-xl font-semibold mb-2">1. Create an Account</h4>
              <p className="text-gray-600">Students, admins, and staff can register and securely log in.</p>
            </div>
            <div className="bg-white p-6 rounded shadow text-center">
              <h4 className="text-xl font-semibold mb-2">2. Apply or Manage</h4>
              <p className="text-gray-600">Students apply for rooms while admins assign and approve them.</p>
            </div>
            <div className="bg-white p-6 rounded shadow text-center">
              <h4 className="text-xl font-semibold mb-2">3. Track and Respond</h4>
              <p className="text-gray-600">Receive updates, report issues, and follow their progress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-10">What Students Say</h3>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-gray-100 p-6 rounded shadow">
              <p className="text-gray-700 italic">"This platform made hostel application so easy. I applied and received confirmation within hours!"</p>
              <p className="text-sm font-semibold text-gray-800 mt-4">– Aline M., UR Student</p>
            </div>
            <div className="bg-gray-100 p-6 rounded shadow">
              <p className="text-gray-700 italic">"Reporting room issues is now quick and efficient. Great system for both students and staff."</p>
              <p className="text-sm font-semibold text-gray-800 mt-4">– Eric N., Hostel Warden</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-blue-100 py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">About the System</h3>
          <p className="text-gray-700">
            SmartHostel is a web-based platform designed to improve hostel allocation and maintenance workflows. Developed to ensure transparency, efficiency, and communication between students and hostel administrators.
          </p>
        </div>
      </section>

      {/* Reusable Footer */}
      <Footer />
    </div>
  );
}
