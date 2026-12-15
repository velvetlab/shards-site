/** Addresses and facts used on more than one page, so a change is made once. */

export const APP = "https://app.shards.design";
export const INFO_EMAIL = "info@mail.shards.design";

/**
 * The partner request: a prefilled email, so every request arrives with what is needed to answer it.
 * The body lines are questions the agency fills in.
 */
export const PARTNER_MAIL = `mailto:${INFO_EMAIL}?subject=${encodeURIComponent("Shards partner program")}&body=${encodeURIComponent(
  ["Agency name:", "Website:", "Country:", "How many client brands do you look after?", "", ""].join("\n"),
)}`;

/**
 * The author of the customer stories. With no photo, the byline shows initials:
 * to add one, put it in public/team/ and set photo to its path (e.g. "/team/luca.jpg").
 */
export const AUTHOR: { name: string; role: string; photo?: string } = {
  name: "Luca Faggianelli",
  role: "Founder, Shards",
};

/** The Pro plan, per editor per month, excluding VAT. */
export const PRICE = { yearly: 29, monthly: 35 };
/** What paying yearly saves on Pro, in whole percent (shown on the billing switch). */
export const YEARLY_SAVING = Math.round((1 - PRICE.yearly / PRICE.monthly) * 100);
