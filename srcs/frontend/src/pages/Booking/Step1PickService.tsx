import { Link, useParams } from 'react-router';
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from '@/components/ui/item';
import { useApi } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { BookingStep, ListStatus } from './BookingStep';
import { bookingUrls } from './bookingUrls';
import type { PublicService } from '@/lib/types';

export default function Step1PickService() {
  const { slug = '' } = useParams();
  const {
    data: services,
    error,
    loading,
  } = useApi<PublicService[]>(`/api/public/${slug}/services`);

  return (
    <BookingStep step={1} title="Choose a service">
      <ListStatus
        loading={loading}
        error={error}
        isEmpty={services?.length === 0}
        emptyText="No services available for booking."
      />

      <ul className="flex flex-col gap-3">
        {services?.map((service) => (
          <li key={service.id}>
            <Item variant="outline" asChild>
              <Link to={bookingUrls.pickStaff(slug, service.id)}>
                <ItemContent>
                  <ItemTitle>{service.name}</ItemTitle>
                  <ItemDescription>{service.durationMin} min</ItemDescription>
                </ItemContent>
                <ItemActions className="font-medium">{formatPrice(service.priceCents)}</ItemActions>
              </Link>
            </Item>
          </li>
        ))}
      </ul>
    </BookingStep>
  );
}
