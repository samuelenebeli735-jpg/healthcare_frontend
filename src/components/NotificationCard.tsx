type NotificationCardProps = {
  title: string;
  message: string;
  time: string;
};

export default function NotificationCard({
  title,
  message,
  time,
}: NotificationCardProps) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-start justify-between">
        <h3 className="font-semibold">
          {title}
        </h3>

        <span className="text-xs text-slate-500">
          {time}
        </span>
      </div>

      <p className="mt-2 text-sm text-slate-600">
        {message}
      </p>
    </div>
  );
}