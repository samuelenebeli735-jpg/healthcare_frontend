"use client";

import { useEffect, useState } from "react";

type QueueData = {
  queueNumber: number;
  currentServing: number;
  status: string;
};

export default function QueuePage() {
  const [queue, setQueue] =
    useState<QueueData | null>(null);

  useEffect(() => {
    const savedQueue = JSON.parse(
      localStorage.getItem("queue") || "null"
    );

    setQueue(savedQueue);
  }, []);

  if (!queue) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold">
            Virtual Queue
          </h1>

          <div className="mt-8 rounded-2xl bg-white p-8 shadow">
            <p>No queue information available.</p>
            <p className="mt-2 text-slate-600">
              Please check in first.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const patientsAhead =
    queue.queueNumber - queue.currentServing;

  const estimatedWait =
    patientsAhead * 4;

  const progress =
    ((queue.currentServing /
      queue.queueNumber) *
      100).toFixed(0);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">
          Virtual Queue
        </h1>

        <p className="mt-2 text-slate-600">
          Track your position while waiting.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">
              Current Serving
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              #{queue.currentServing}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">
              Your Number
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              #{queue.queueNumber}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">
              Patients Ahead
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              {patientsAhead}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">
              Estimated Wait
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              {estimatedWait} mins
            </h2>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold">
            Queue Progress
          </h2>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <p className="mt-3 text-sm text-slate-600">
            You are moving closer to the front of the queue.
          </p>
        </div>
      </div>
    </main>
  );
}