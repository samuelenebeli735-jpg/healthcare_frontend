type AppointmentCardProps = {
  service: string;
  doctor: string;
  date: string;
  time: string;
  status: string;
};

export default function AppointmentCard({
  service,
  doctor,
  date,
  time,
  status,
}: AppointmentCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{service}</h3>
          <p className="text-sm text-slate-500">{doctor}</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            status === "Confirmed"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-sm text-slate-600">
          <strong>Date:</strong> {date}
        </p>

        <p className="text-sm text-slate-600">
          <strong>Time:</strong> {time}
        </p>
      </div>
    </div>
  );
}