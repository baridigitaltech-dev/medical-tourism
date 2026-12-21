/** Funnel attribution for this standalone site. Treatment details are never added here. */
export const medicalFunnel = {
  slug: "medical-tourism",
  trackingId: "medical_tourism",
  name: "International Medical Tourism",
} as const;

export function trackingFields(slug?: string) {
  return {
    funnel: slug ?? medicalFunnel.slug,
    funnel_id: medicalFunnel.trackingId,
  };
}
