"use client";

import { useRouter } from "next/navigation";

export default function CheckInPage() {
  const router = useRouter();

  const handleCheckIn = () => {
    const appointments = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    if (appointments.length === 0) {
      alert("No appointment found. Please book an appointment first.");
      return;
    }

    const queueData = {
      queueNumber: Math.floor(Math.random() * 20) + 10,
      currentServing: 10,
      status: "Waiting",
      checkedInAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "queue",
      JSON.stringify(queueData)
    );

    alert(
      `Check-in successful! Your queue number is #${queueData.queueNumber}`
    );

    router.push("/queue");
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl items-center">
        <div className="w-full rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h1 className="text-3xl font-bold">
            Virtual Check-In
          </h1>

          <p className="mt-2 text-slate-600">
            Confirm your arrival and join the queue.
          </p>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6">
            <p className="text-sm text-slate-500">
              Appointment Status
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Appointment Found
            </h2>

            <p className="mt-2 text-slate-600">
              Ready for check-in
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={handleCheckIn}
              className="rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
            >
              Check In
            </button>

            <button
              onClick={() =>
                alert("QR Scanner coming soon")
              }
              className="rounded-lg bg-slate-800 px-6 py-3 text-white"
            >
              Scan QR Code
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}