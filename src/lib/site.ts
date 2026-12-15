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

/** The free trial, in days: the app's TRIAL_DAYS (lib/billing/plans.ts in the app repo). */
export const TRIAL_DAYS = 14;

/**
 * Founding price: the first customers keep today's Pro price for as long as their
 * subscription runs without interruption (Terms, section 6). In Stripe these are the
 * prices with lookup keys pro_monthly / pro_yearly and metadata founding=true.
 */
export const FOUNDING_CUSTOMERS = 100;

/** Who sells Shards, as the app's legal pages name it (lib/legal/entity.ts in the app repo). */
export const COMPANY = {
  name: "Velvet Lab SComm",
  street: "Rue de Laeken 119A",
  postalCode: "1000",
  city: "Brussels",
  country: "Belgium",
  vat: "BE0761885015",
};
export const LEGAL = { terms: `${APP}/legal/terms`, privacy: `${APP}/legal/privacy`, cookies: `${APP}/legal/cookies` };

/** The Pro plan, per editor per month, excluding VAT. */
export const PRICE = { yearly: 29, monthly: 35 };
/** What paying yearly saves on Pro, in whole percent (shown on the billing switch). */
export const YEARLY_SAVING = Math.round((1 - PRICE.yearly / PRICE.monthly) * 100);
