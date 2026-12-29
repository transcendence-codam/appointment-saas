import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty';
import { Skeleton } from '@/components/ui/skeleton';

const TOTAL_STEPS = 4;

type BookingStepProps = {
  step: number;
  title: string;
  back?: { to: string; label: string };
  children: ReactNode;
};

// shared layout of every booking step (title, counter etc)
export function BookingStep({ step, title, back, children }: BookingStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-1">
        {back && (
          <Button variant="ghost" size="sm" className="-ml-3 mb-3" asChild>
            <Link to={back.to}>
              <ChevronLeft />
              {back.label}
            </Link>
          </Button>
        )}
        <p className="text-sm text-muted-foreground">
          Step {step} of {TOTAL_STEPS}
        </p>
        <h1 className="text-2xl font-semibold">{title}</h1>
      </div>
      {children}
    </div>
  );
}

type ListStatusProps = {
  loading: boolean;
  error: Error | null;
  isEmpty: boolean;
  emptyText: string;
};

// handle loading, error and empty list
export function ListStatus({ loading, error, isEmpty, emptyText }: ListStatusProps) {
  if (loading) {
    return (
      <div className="flex flex-col gap-3" aria-busy="true">
        <Skeleton className="h-16" />
        <Skeleton className="h-16" />
        <Skeleton className="h-16" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    );
  }

  if (isEmpty) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyTitle>Nothing to book yet</EmptyTitle>
          <EmptyDescription>{emptyText}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return null;
}
