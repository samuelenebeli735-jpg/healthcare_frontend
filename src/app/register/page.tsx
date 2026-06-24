"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setLoading(true);

    setTimeout(() => {
      alert("Account Created Successfully");
      router.push("/login");
    }, 1000);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Register
        </h1>

        <input
          placeholder="Full Name"
          className="mb-4 w-full rounded-lg border p-3"
        />

        <input
          placeholder="Email"
          className="mb-4 w-full rounded-lg border p-3"
        />

        <input
          placeholder="Password"
          type="password"
          className="mb-4 w-full rounded-lg border p-3"
        />

        <button
          onClick={handleRegister}
          className="w-full rounded-lg bg-green-600 p-3 text-white"
        >
          {loading
            ? "Creating..."
            : "Create Account"}
        </button>
      </div>
    </main>
  );
}