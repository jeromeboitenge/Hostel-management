"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
    phoneNumber: "",
    studentId: "",
    gender: "",
    department: "",
    year: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Full Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!formData.phoneNumber) newErrors.phoneNumber = "Phone Number is required";
    if (formData.role === "student") {
      if (!formData.studentId) newErrors.studentId = "Student ID is required";
      if (!formData.department) newErrors.department = "Department is required";
      if (!formData.year || isNaN(formData.year)) newErrors.year = "Valid year is required";
    }
    if (!formData.gender) newErrors.gender = "Gender is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log("Form Submitted:", formData);
    }
  };

  const isStudent = formData.role === "student";

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header isActive="register" />

      <section className="flex-1 flex items-center justify-center py-12 px-6 bg-white">
        <div className="w-full max-w-3xl bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Create an Account</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-700">Role</label>
                <select name="role" value={formData.role} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white">
                  <option value="student">Student</option>
                  <option value="maintainer">Maintainer</option>
                  <option value="warden">Warden</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white" />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white" />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white" />
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Confirm Password</label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white" />
                {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white" />
                {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white">
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
              </div>
             
              {isStudent && (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Student ID</label>
                    <input type="text" name="studentId" value={formData.studentId} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white" />
                    {errors.studentId && <p className="text-red-500 text-sm mt-1">{errors.studentId}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Department</label>
                    <input type="text" name="department" value={formData.department} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white" />
                    {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Year</label>
                    <input type="number" name="year" value={formData.year} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 bg-white" />
                    {errors.year && <p className="text-red-500 text-sm mt-1">{errors.year}</p>}
                  </div>
                </>
              )}
            </div>

            <div className="pt-6 text-center">
              <Button type="submit" className="w-full md:w-1/2 mx-auto">Register</Button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
