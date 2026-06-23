const notifications = [
  {
    title: "Appointment Confirmed",
    desc: "Your booking for General Clinic on Monday at 10:00 AM has been confirmed.",
  },
  {
    title: "Queue Updated",
    desc: "Your queue position has changed to #4.",
  },
  {
    title: "Doctor Ready",
    desc: "Please proceed to the consultation area. You are next.",
  },
];

export default function NotificationsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">Notifications</h1>
        <p className="mt-2 text-slate-600">Important updates about your appointments and queue status.</p>

        <div className="mt-8 space-y-4">
          {notifications.map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}