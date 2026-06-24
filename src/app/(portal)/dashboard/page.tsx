"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const quickActions = [
  { title: "Book Appointment", href: "/appointments" },
  { title: "View History", href: "/history" },
  { title: "Virtual Queue", href: "/queue" },
  { title: "Check In", href: "/checkin" },
];

const notifications = [
  "Appointment confirmed",
  "Queue status available",
  "Remember to check in before arrival",
];

type Appointment = {
  id?: number;
  service: string;
  doctor: string;
  date: string;
  time: string;
  status: string;
};

export default function DashboardPage() {
  const [appointment, setAppointment] =
    useState<Appointment | null>(null);

  useEffect(() => {
    const savedAppointments = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    if (savedAppointments.length > 0) {
      setAppointment(
        savedAppointments[savedAppointments.length - 1]
      );
    }
  }, []);

  return (
    <main className="bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold">
              Dashboard
            </h1>

            <p className="mt-1 text-slate-600">
              Welcome back. Here is your current status.
            </p>
          </div>

          <Link
            href="/appointments"
            className="w-fit rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Book New Appointment
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">
              Upcoming Appointment
            </p>

            {appointment ? (
              <>
                <h2 className="mt-2 text-2xl font-semibold">
                  {appointment.service}
                </h2>

                <p className="mt-2 text-slate-600">
                  {appointment.date}
                </p>

                <p className="text-slate-600">
                  {appointment.time}
                </p>

                <p className="mt-2 text-sm font-medium text-blue-600">
                  {appointment.status}
                </p>
              </>
            ) : (
              <>
                <h2 className="mt-2 text-2xl font-semibold">
                  No Appointment
                </h2>

                <p className="mt-2 text-slate-600">
                  Book your first appointment.
                </p>
              </>
            )}
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">
              Queue Position
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              #12
            </h2>

            <p className="mt-2 text-slate-600">
              5 patients ahead
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">
              Notifications
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              {notifications.length}
            </h2>

            <p className="mt-2 text-slate-600">
              Latest updates available
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold">
              Quick Actions
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {quickActions.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold">
              Recent Notifications
            </h2>

            <div className="mt-4 space-y-3">
              {notifications.map((note) => (
                <div
                  key={note}
                  className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700"
                >
                  {note}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}