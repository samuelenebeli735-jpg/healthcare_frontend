import { Bell, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          Student Health System
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell size={22} />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <UserCircle size={30} />
      </div>
    </header>
  );
}