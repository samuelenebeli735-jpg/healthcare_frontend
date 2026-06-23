type QueueCardProps = {
  currentServing: number;
  yourNumber: number;
  patientsAhead: number;
  waitTime: string;
};

export default function QueueCard({
  currentServing,
  yourNumber,
  patientsAhead,
  waitTime,
}: QueueCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-semibold">
        Queue Status
      </h2>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-slate-500">
            Current Serving
          </p>

          <h3 className="text-2xl font-bold">
            {currentServing}
          </h3>
        </div>

        <div>
          <p className="text-sm text-slate-500">
            Your Number
          </p>

          <h3 className="text-2xl font-bold">
            {yourNumber}
          </h3>
        </div>

        <div>
          <p className="text-sm text-slate-500">
            Patients Ahead
          </p>

          <h3 className="text-2xl font-bold">
            {patientsAhead}
          </h3>
        </div>

        <div>
          <p className="text-sm text-slate-500">
            Estimated Wait
          </p>

          <h3 className="text-2xl font-bold">
            {waitTime}
          </h3>
        </div>
      </div>
    </div>
  );
}