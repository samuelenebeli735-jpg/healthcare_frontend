"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AppointmentsPage() {
  const router = useRouter();

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "01:00 PM",
    "02:00 PM",
  ];

  const [service, setService] = useState("General Clinic");
  const [doctor, setDoctor] = useState("Any Available Doctor");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(timeSlots[0]);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAppointment = async () => {
    if (!date) {
      alert("Please select a date");
      return;
    }

    try {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("Please login first");
        return;
      }

      const { error } = await supabase
        .from("appointments")
        .insert([
  {
    user_id: user.id,
    service,
    doctor,
    appointment_date: date,
    appointment_time: time,
    reason,
  },
]);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Appointment booked successfully!");

      setService("General Clinic");
      setDoctor("Any Available Doctor");
      setDate("");
      setTime(timeSlots[0]);
      setReason("");

      router.push("/history");
    } catch (error) {
      console.error(error);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">Book Appointment</h1>

        <p className="mt-2 text-slate-600">
          Choose a service, date, and available time slot.
        </p>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <form
            className="grid gap-5 md:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              handleAppointment();
            }}
          >
            <div>
              <label className="mb-2 block text-sm font-medium">
                Service
              </label>

              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              >
                <option>General Clinic</option>
                <option>Dental Clinic</option>
                <option>Eye Clinic</option>
                <option>Mental Health</option>
                <option>Pharmacy</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Doctor
              </label>

              <select
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              >
                <option>Any Available Doctor</option>
                <option>Dr. Adebayo</option>
                <option>Dr. Musa</option>
                <option>Dr. Okafor</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Time Slot
              </label>

              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              >
                {timeSlots.map((slot) => (
                  <option key={slot}>{slot}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Reason for Visit
              </label>

              <textarea
                rows={4}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Briefly describe your health concern"
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {loading
                  ? "Booking..."
                  : "Confirm Appointment"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}