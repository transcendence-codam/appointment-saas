export const bookingUrls = {
  pickService: (slug: string) => `/b/${slug}`,

  pickStaff: (slug: string, serviceId: string) =>
    `/b/${slug}/staff?${new URLSearchParams({ serviceId })}`,

  pickTime: (slug: string, serviceId: string, staffId: string) =>
    `/b/${slug}/time?${new URLSearchParams({ serviceId, staffId })}`,

  enterDetails: (slug: string, serviceId: string, staffId: string, startsAt: string) =>
    `/b/${slug}/details?${new URLSearchParams({ serviceId, staffId, startsAt })}`,

  confirmation: (slug: string) => `/b/${slug}/done`,
};
