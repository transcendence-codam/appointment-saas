import type { ClientInput } from '../client/client.types.js';

export type CreateAppointmentInput = {
  serviceId: string;
  staffId: string;
  startsAt: string; // ISO 8601 datetime
  client: ClientInput;
};

export type CreateAppointmentResponse = {
  appointmentId: string;
  reference: string;
  startsAt: string; // ISO 8601 datetime
  endsAt: string; // ISO 8601 datetime
};
