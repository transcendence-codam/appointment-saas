export type PublicService = {
  id: string;
  name: string;
  durationMin: number;
  priceCents: number;
};

export type PublicStaff = {
  id: string;
  displayName: string;
  jobTitle: string | null;
  bio: string | null;
  photoUrl: string | null;
};

export class ApiRequestError extends Error {
  readonly code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.code = code;
  }
}
