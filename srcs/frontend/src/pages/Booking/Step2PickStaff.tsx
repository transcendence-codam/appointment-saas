import { Link, Navigate, useParams, useSearchParams } from 'react-router';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';
import { useApi } from '@/lib/api';
import { BookingStep, ListStatus } from './BookingStep';
import { bookingUrls } from './bookingUrls';
import type { PublicStaff } from '@/lib/types';

export default function Step2PickStaff() {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get('serviceId');

  if (!serviceId) {
    return <Navigate to={bookingUrls.pickService(slug)} replace />;
  }

  return <StaffList slug={slug} serviceId={serviceId} />;
}

function StaffList({ slug, serviceId }: { slug: string; serviceId: string }) {
  const {
    data: staff,
    error,
    loading,
  } = useApi<PublicStaff[]>(`/api/public/${slug}/services/${serviceId}/staff`);

  return (
    <BookingStep
      step={2}
      title="Choose a staff member"
      back={{ to: bookingUrls.pickService(slug), label: 'Back to services' }}
    >
      <ListStatus
        loading={loading}
        error={error}
        isEmpty={staff?.length === 0}
        emptyText="No staff available for this service."
      />

      <ul className="flex flex-col gap-3">
        {staff?.map((staffMember) => (
          <li key={staffMember.id}>
            <Item variant="outline" asChild>
              <Link to={bookingUrls.pickTime(slug, serviceId, staffMember.id)}>
                <ItemMedia>
                  <Avatar className="size-12">
                    {staffMember.photoUrl && <AvatarImage src={staffMember.photoUrl} alt="" />}
                    <AvatarFallback>{staffMember.displayName.charAt(0)}</AvatarFallback>
                  </Avatar>
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{staffMember.displayName}</ItemTitle>
                  {staffMember.jobTitle && (
                    <ItemDescription>{staffMember.jobTitle}</ItemDescription>
                  )}
                </ItemContent>
              </Link>
            </Item>
          </li>
        ))}
      </ul>
    </BookingStep>
  );
}
