"use client";

import { useEffect, useState } from "react";

type Appointment = {
  id?: number;
  date: string;
  service: string;
  doctor: string;
  status: string;
};

export default function HistoryPage() {
  const [history, setHistory] = useState<Appointment[]>([]);

  useEffect(() => {
    const savedAppointments = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    if (savedAppointments.length > 0) {
      setHistory(savedAppointments.reverse());
    } else {
      setHistory([
        {
          date: "2026-06-10",
          service: "General Clinic",
          doctor: "Dr. Adebayo",
          status: "Completed",
        },
        {
          date: "2026-05-28",
          service: "Dental Clinic",
          doctor: "Dr. Musa",
          status: "Missed",
        },
        {
          date: "2026-05-12",
          service: "Eye Clinic",
          doctor: "Dr. Okafor",
          status: "Completed",
        },
      ]);
    }
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">
          Appointment History
        </h1>

        <p className="mt-2 text-slate-600">
          Review your past visits and appointment outcomes.
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <table className="w-full text-left">
            <thead className="bg-slate-100 text-sm text-slate-600">
              <tr>
                <th className="px-6 py-4 font-medium">
                  Date
                </th>
                <th className="px-6 py-4 font-medium">
                  Service
                </th>
                <th className="px-6 py-4 font-medium">
                  Doctor
                </th>
                <th className="px-6 py-4 font-medium">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {history.map((item, index) => (
                <tr
                  key={item.id || index}
                  className="border-t border-slate-200"
                >
                  <td className="px-6 py-4">
                    {item.date}
                  </td>

                  <td className="px-6 py-4">
                    {item.service}
                  </td>

                  <td className="px-6 py-4">
                    {item.doctor}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        item.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : item.status === "Confirmed"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}