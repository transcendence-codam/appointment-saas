import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router';
import MOCKSlotGrid from '@/components/MOCKSlotGrid';
import { BookingStep } from './BookingStep';
import { bookingUrls } from './bookingUrls';

export default function Step3PickTime() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get('serviceId');
  const staffId = searchParams.get('staffId');

  if (!serviceId || !staffId) {
    return <Navigate to={bookingUrls.pickService(slug)} replace />;
  }

  const goToDetails = (startsAt: string) =>
    navigate(bookingUrls.enterDetails(slug, serviceId, staffId, startsAt));

  return (
    <BookingStep
      step={3}
      title="Choose a time"
      back={{ to: bookingUrls.pickStaff(slug, serviceId), label: 'Back to staff' }}
    >
      <MOCKSlotGrid serviceId={serviceId} staffId={staffId} onSelect={goToDetails} />
    </BookingStep>
  );
}
