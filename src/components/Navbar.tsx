"use client";

import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut();

      localStorage.clear();

      alert("Logged out successfully");

      router.push("/login");
    } catch (error) {
      console.error(error);

      alert("Logout failed");
    }
  };

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <h1 className="text-xl font-bold">
        Student Health Management System
      </h1>

      <button
        onClick={handleLogout}
        className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
      >
        Logout
      </button>
    </header>
  );
}