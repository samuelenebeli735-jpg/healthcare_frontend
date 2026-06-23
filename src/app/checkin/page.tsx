export default function CheckInPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl items-center">
        <div className="w-full rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h1 className="text-3xl font-bold">Virtual Check-In</h1>
          <p className="mt-2 text-slate-600">
            Confirm your arrival and join the queue for your appointment.
          </p>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Appointment Status</p>
            <h2 className="mt-2 text-2xl font-semibold">Appointment Found</h2>
            <p className="mt-2 text-slate-600">General Clinic · Monday, 10:00 AM</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <button
              type="button"
              className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Check In
            </button>
            <button
              type="button"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
            >
              Scan QR Code
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}