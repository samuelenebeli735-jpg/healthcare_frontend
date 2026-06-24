import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            Healthcare Appointment System
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Book appointments, check in virtually, and follow your queue in one
            place.
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-slate-600">
            A simple student healthcare frontend for appointment booking,
            virtual queue tracking, notifications, check-in, and visit history.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/login"
              className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
            >
              Register
            </Link>

            <Link
              href="/dashboard"
              className="rounded-xl bg-slate-900 px-6 py-3 font-medium text-white transition hover:bg-slate-800"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <Link href="/appointments">
            <div className="cursor-pointer rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
              <h2 className="text-xl font-semibold">Book Appointment</h2>

              <p className="mt-2 text-slate-600">
                Choose a service, date, and time slot.
              </p>
            </div>
          </Link>

          <Link href="/checkin">
            <div className="cursor-pointer rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
              <h2 className="text-xl font-semibold">Virtual Check-In</h2>

              <p className="mt-2 text-slate-600">
                Mark your arrival without standing in a physical line.
              </p>
            </div>
          </Link>

          <Link href="/queue">
            <div className="cursor-pointer rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
              <h2 className="text-xl font-semibold">Live Queue</h2>

              <p className="mt-2 text-slate-600">
                See your queue position and expected waiting time.
              </p>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
