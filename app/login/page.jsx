"use client";

import { useState } from "react";
import Header from "@/components/Header";

import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log("Login Form Submitted:", formData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header isActive="login" />

      <section className="flex-1 flex items-center justify-center py-12 px-6 bg-white">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Login to Your Account</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            <div className="pt-4 text-center">
              <Button type="submit" className="w-full">Login</Button>
            </div>

            <p className="text-center text-sm text-gray-600">
              Don't have an account? <a href="/register" className="text-blue-600 hover:underline">Register here</a>
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
