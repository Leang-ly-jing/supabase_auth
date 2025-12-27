"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { loginWithGoogle } from "@/action/auth";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    // Handle your email/password signup logic here
    console.log({ firstName, lastName, email, password });

    // Optionally Google signup
    const { url } = await loginWithGoogle("/dashboard");
    if (url) window.location.href = url;
  }

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-xl rounded-2xl p-8 sm:w-96 w-full flex flex-col items-center">
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
          <p className="mt-2 text-gray-500 text-sm">
            Sign up to get started with your account
          </p>
        </header>

        <form className="w-full flex flex-col gap-4" onSubmit={handleSignup}>
          {/* First Name */}
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Last Name */}
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Signup Button */}
          <Button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Sign Up
          </Button>

          {/* OR separator */}
          <div className="flex items-center justify-center my-2 text-gray-400 text-sm">
            OR
          </div>

          {/* Google Signup */}
          <Button
            type="button"
            onClick={handleSignup}
            className="flex w-full items-center justify-center gap-x-3 border border-gray-300 hover:bg-gray-100 transition-colors rounded-lg py-2"
            variant={"outline"}
          >
            <img
              width="24"
              height="24"
              src="https://img.icons8.com/fluency/48/google-logo.png"
              alt="google-logo"
            />
            Sign up with Google
          </Button>

          {/* Already have account */}
          <p className="text-sm text-gray-500 mt-4 text-center">
            Already have an account?{" "}
            <a href="/login" className="text-blue-600 hover:underline">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}




