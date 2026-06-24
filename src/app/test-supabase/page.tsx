"use client";

import { supabase } from "@/lib/supabase";

export default function TestPage() {
  const testConnection = async () => {
    console.log(supabase);

    alert("Supabase connected!");
  };

  return (
    <div className="p-8">
      <button
        onClick={testConnection}
        className="rounded bg-green-600 px-4 py-2 text-white"
      >
        Test Supabase
      </button>
    </div>
  );
}