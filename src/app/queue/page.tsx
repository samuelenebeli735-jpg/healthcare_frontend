const queueDetails = [
  { label: "Current Serving", value: "21" },
  { label: "Your Number", value: "26" },
  { label: "Patients Ahead", value: "5" },
  { label: "Estimated Wait", value: "18 mins" },
];

export default function QueuePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">Virtual Queue</h1>
        <p className="mt-2 text-slate-600">Track your position while waiting for your turn.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {queueDetails.map((item) => (
            <div key={item.label} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm text-slate-500">{item.label}</p>
              <h2 className="mt-2 text-4xl font-bold">{item.value}</h2>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold">Queue Progress</h2>
          <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-[62%] rounded-full bg-blue-600" />
          </div>
          <p className="mt-3 text-sm text-slate-600">You are moving closer to the front of the queue.</p>
        </div>
      </div>
    </main>
  );
}