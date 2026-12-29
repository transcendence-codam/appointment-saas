import { Link, useLocation, useParams } from 'react-router';
import { CalendarCheck } from 'lucide-react';
import type { CreateAppointmentResponse } from '@appointment-saas/shared';
import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { formatDateTime } from '@/lib/format';
import { bookingUrls } from './bookingUrls';

export default function Step5Confirmation() {
  const { slug = '' } = useParams();
  const booking = useLocation().state as CreateAppointmentResponse | null;

  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CalendarCheck />
        </EmptyMedia>

        <EmptyTitle>
          <h1>Booking confirmed</h1>
        </EmptyTitle>

        {booking && (
          <EmptyDescription>
            {formatDateTime(booking.startsAt)}
            <br />
            Your reference: <span className="font-mono font-semibold">{booking.reference}</span>
          </EmptyDescription>
        )}
      </EmptyHeader>

      <EmptyContent>
        <Button variant="outline" asChild>
          <Link to={bookingUrls.pickService(slug)}>Book another appointment</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
