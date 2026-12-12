
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const { fullName, email, password, confirmPassword } = formData;

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existingUser = users.find(
      (user: { email: string }) =>
        user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existingUser) {
      setError("This email is already registered. Please sign in.");
      return;
    }

    const newUser = {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    localStorage.setItem(
      "users",
      JSON.stringify([...users, newUser])
    );

    alert("Registration successful! Please sign in.");

    router.push("/");
  };

  const inputClass =
    "w-full rounded-lg border border-[#F4D9A0]/25 bg-[#2E1E13]/90 p-3 text-sm text-white outline-none transition placeholder:text-[#BBA991]/60 focus:border-[#C8792C] focus:ring-1 focus:ring-[#C8792C]";

  return (
    <div className="min-h-dvh w-full">
      <main className="relative z-10 w-full max-w-6xl">
        <section className="mx-auto w-full max-w-md rounded-2xl border border-[#F4D9A0]/30 bg-[#322115]/80 p-6 shadow-xl sm:p-8">

          <div className="mb-7 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C8792C]">
              Join Our Team
            </p>

            <h1 className="font-serif text-3xl font-bold text-[#FFF8EE]">
              Create Account
            </h1>

            <p className="mt-2 text-sm text-[#DFCFBA]">
              Register to access RJ Groups HRMS
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm text-[#F4D9A0]">
                <span className="text-red-400">*</span>Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#F4D9A0]">
                <span className="text-red-400">*</span>Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#F4D9A0]">
                <span className="text-red-400">*</span>Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
                minLength={8}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#F4D9A0]">
                <span className="text-red-400">*</span>Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                minLength={8}
                required
                className={inputClass}
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-center text-sm text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-3 w-full rounded-lg bg-gradient-to-r from-[#A95E20] via-[#C8792C] to-[#D88A3D] p-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Sign Up
            </button>
          </form>

          <div className="my-6 h-px bg-[#F4D9A0]/25" />

          <p className="text-center text-sm text-[#DFCFBA]">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => router.push("/")}
              className="font-semibold text-[#F4D9A0] hover:text-white"
            >
              Sign In
            </button>
          </p>
        </section>
      </main>
    </div>
  );
}
