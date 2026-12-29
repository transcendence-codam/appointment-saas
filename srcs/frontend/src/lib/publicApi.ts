import type {
  CreateAppointmentInput,
  CreateAppointmentResponse,
  PublicService,
  PublicStaff,
} from '@appointment-saas/shared';
import { postJson, useApi } from './api';

const base = (slug: string) => `/api/public/${encodeURIComponent(slug)}`;

export function useServices(slug: string) {
  return useApi<PublicService[]>(`${base(slug)}/services`);
}

export function useServiceStaff(slug: string, serviceId: string) {
  return useApi<PublicStaff[]>(`${base(slug)}/services/${encodeURIComponent(serviceId)}/staff`);
}

export function createBooking(slug: string, body: CreateAppointmentInput) {
  return postJson<CreateAppointmentResponse>(`${base(slug)}/bookings`, body);
}
