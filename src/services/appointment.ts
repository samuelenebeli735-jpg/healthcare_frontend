import { appointments } from "@/lib/mock-data";

export async function getAppointments() {
  return appointments;
}

export async function getAppointmentById(id: number) {
  return appointments.find(
    (appointment) => appointment.id === id
  );
}

export async function createAppointment(
  appointment: unknown
) {
  console.log("Creating appointment:", appointment);

  return {
    success: true,
  };
}