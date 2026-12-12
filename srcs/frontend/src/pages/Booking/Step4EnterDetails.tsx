import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router';
import {
  ErrorCode,
  type CreateAppointmentInput,
  type CreateAppointmentResponse,
} from '@appointment-saas/shared';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { postJson, useApi } from '@/lib/api';
import { formatDateTime, formatPrice } from '@/lib/format';
import { BookingStep } from './BookingStep';
import { bookingUrls } from './bookingUrls';
import { ApiRequestError, type PublicService, type PublicStaff } from '@/lib/types';

export default function Step4EnterDetails() {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get('serviceId');
  const staffId = searchParams.get('staffId');
  const startsAt = searchParams.get('startsAt');

  if (!serviceId || !staffId || !startsAt) {
    return <Navigate to={bookingUrls.pickService(slug)} replace />;
  }

  return <DetailsForm slug={slug} serviceId={serviceId} staffId={staffId} startsAt={startsAt} />;
}

type DetailsFormProps = {
  slug: string;
  serviceId: string;
  staffId: string;
  startsAt: string;
};

function DetailsForm({ slug, serviceId, staffId, startsAt }: DetailsFormProps) {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<{ code?: string; message: string } | null>(null);

  const { data: services } = useApi<PublicService[]>(`/api/public/${slug}/services`);
  const { data: staff } = useApi<PublicStaff[]>(`/api/public/${slug}/services/${serviceId}/staff`);
  const service = services?.find((s) => s.id === serviceId);
  const staffMember = staff?.find((s) => s.id === staffId);

  const pickTimeUrl = bookingUrls.pickTime(slug, serviceId, staffId);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const phone = String(form.get('phone') ?? '').trim();

    const body: CreateAppointmentInput = {
      serviceId,
      staffId,
      startsAt,
      client: {
        name: String(form.get('name') ?? ''),
        email: String(form.get('email') ?? ''),
        ...(phone && { phone }),
      },
    };

    setSubmitting(true);
    setError(null);
    try {
      const booking = await postJson<CreateAppointmentResponse>(
        `/api/public/${slug}/bookings`,
        body,
      );
      navigate(bookingUrls.confirmation(slug), { state: booking, replace: true });
    } catch (err) {
      setError(
        err instanceof ApiRequestError
          ? { code: err.code, message: err.message }
          : { message: 'Something went wrong, please try again' },
      );
      setSubmitting(false);
    }
  };

  const slotNoLongerFree =
    error?.code === ErrorCode.SLOT_TAKEN || error?.code === ErrorCode.SLOT_UNAVAILABLE;

  return (
    <BookingStep step={4} title="Your details" back={{ to: pickTimeUrl, label: 'Back to times' }}>
      <Card>
        <CardHeader>
          <CardTitle>{service?.name ?? 'Service'}</CardTitle>
          {staffMember && <CardDescription>with {staffMember.displayName}</CardDescription>}
          <CardDescription>
            {formatDateTime(startsAt)}
            {service && ` · ${service.durationMin} min · ${formatPrice(service.priceCents)}`}
          </CardDescription>
        </CardHeader>
      </Card>

      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="client-name">Name</FieldLabel>
            <Input id="client-name" name="name" required maxLength={255} autoComplete="name" />
          </Field>

          <Field>
            <FieldLabel htmlFor="client-email">Email</FieldLabel>
            <Input
              id="client-email"
              name="email"
              type="email"
              required
              maxLength={255}
              autoComplete="email"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="client-phone">
              Phone <span className="font-normal text-muted-foreground">(optional)</span>
            </FieldLabel>
            <Input id="client-phone" name="phone" type="tel" maxLength={50} autoComplete="tel" />
          </Field>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>
                {error.message}{' '}
                {slotNoLongerFree && <Link to={pickTimeUrl}>Pick another time</Link>}
              </AlertDescription>
            </Alert>
          )}

          <Button type="submit" size="lg" disabled={submitting}>
            {submitting && <Spinner />}
            {submitting ? 'Booking...' : 'Confirm booking'}
          </Button>
        </FieldGroup>
      </form>
    </BookingStep>
  );
}
