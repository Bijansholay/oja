import { Listing } from "@/lib/types";

/** Return the seller's seasonal price only during its inclusive date window. */
export function getEffectiveListingPrice(
  listing: Pick<Listing, "price" | "seasonalPrice" | "seasonalAdjustmentPercent" | "seasonStart" | "seasonEnd">,
  now: Date = new Date()
): number {
  if (
    !listing.seasonStart ||
    !listing.seasonEnd
  ) {
    return listing.price;
  }

  const dateParts = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const datePart = (type: string) => dateParts.find((part) => part.type === type)?.value || "";
  const today = `${datePart("year")}-${datePart("month")}-${datePart("day")}`;
  if (today < listing.seasonStart || today > listing.seasonEnd) return listing.price;
  if (typeof listing.seasonalPrice === "number") return listing.seasonalPrice;
  if (typeof listing.seasonalAdjustmentPercent === "number") {
    return Math.round(listing.price * (1 + listing.seasonalAdjustmentPercent / 100));
  }
  return listing.price;
}
