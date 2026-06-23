type HistoryItem = {
  date: string;
  service: string;
  doctor: string;
  status: string;
};

type HistoryTableProps = {
  data: HistoryItem[];
};

export default function HistoryTable({
  data,
}: HistoryTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-4 text-left">
              Date
            </th>

            <th className="px-6 py-4 text-left">
              Service
            </th>

            <th className="px-6 py-4 text-left">
              Doctor
            </th>

            <th className="px-6 py-4 text-left">
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              className="border-t"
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
  );
}