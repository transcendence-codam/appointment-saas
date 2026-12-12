// Ai generated placeholder to test appt booking flow till a component is developed

// MOCK: placeholder slot grid until the real availability component is ready.
// Shows fake slots (next 7 days, 09:00-17:00 every 30 min) and does not call the backend.
// Keep the props when swapping in the real component so the booking page does not change.

import { Button } from '@/components/ui/button';

type Props = {
  serviceId: string;
  staffId: string;
  onSelect: (startsAt: string) => void; // ISO 8601 datetime
};

const DAYS_SHOWN = 7;
const FIRST_HOUR = 9;
const LAST_HOUR = 17;
const SLOT_EVERY_MIN = 30;

function buildMockDays() {
  return Array.from({ length: DAYS_SHOWN }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() + i + 1); // start tomorrow so min notice is always respected
    day.setHours(0, 0, 0, 0);

    const slots: Date[] = [];
    for (let minute = FIRST_HOUR * 60; minute < LAST_HOUR * 60; minute += SLOT_EVERY_MIN) {
      slots.push(new Date(day.getTime() + minute * 60_000));
    }
    return { day, slots };
  });
}

export default function MOCKSlotGrid({ serviceId, staffId, onSelect }: Props) {
  // Unused by the mock; the real component will fetch availability with them
  void serviceId;
  void staffId;

  return (
    <div className="flex flex-col gap-6">
      {buildMockDays().map(({ day, slots }) => (
        <section key={day.toISOString()}>
          <h2 className="mb-2 font-medium">
            {day.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
          </h2>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {slots.map((slot) => (
              <Button
                key={slot.toISOString()}
                variant="outline"
                size="sm"
                onClick={() => onSelect(slot.toISOString())}
              >
                {slot.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
              </Button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
