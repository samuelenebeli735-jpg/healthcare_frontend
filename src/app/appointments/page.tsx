export default function AppointmentsPage() {
  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM"];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">Book Appointment</h1>
        <p className="mt-2 text-slate-600">Choose a service, date, and available time slot.</p>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <form className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Service</label>
              <select className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500">
                <option>General Clinic</option>
                <option>Dental Clinic</option>
                <option>Eye Clinic</option>
                <option>Mental Health</option>
                <option>Pharmacy</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Doctor</label>
              <select className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500">
                <option>Any Available Doctor</option>
                <option>Dr. Adebayo</option>
                <option>Dr. Musa</option>
                <option>Dr. Okafor</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Date</label>
              <input
                type="date"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Time Slot</label>
              <select className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500">
                {timeSlots.map((slot) => (
                  <option key={slot}>{slot}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">Reason for Visit</label>
              <textarea
                rows={4}
                placeholder="Briefly describe your health concern"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Confirm Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}