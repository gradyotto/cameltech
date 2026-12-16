// Attribution accepts only known campaign codes; anything else is "unknown".
export const SOURCES = ["linkedin", "referral", "google_business", "google_ads", "email", "unknown"] as const;
export type Source = (typeof SOURCES)[number];

const CODES: Record<string, Source> = {
  li: "linkedin",
  ref: "referral",
  gbp: "google_business",
  gads: "google_ads",
  em: "email",
};

export function sourceFromCode(code: unknown): Source {
  return (typeof code === "string" && Object.hasOwn(CODES, code) && CODES[code]) || "unknown";
}

export function normalizeSource(value: unknown): Source {
  return SOURCES.find((source) => source === value) ?? "unknown";
}

// Browser-only, held in memory for the visit: set from ?src= in an effect, never during render.
let current: Source = "unknown";

export function rememberSource(search: string) {
  const source = sourceFromCode(new URLSearchParams(search).get("src"));
  if (source !== "unknown") current = source;
}

export function currentSource(): Source {
  return current;
}
