import type { PostHog } from "posthog-js";

let client: Promise<PostHog | null> | undefined;

function getPostHog() {
  const privacyNavigator = navigator as Navigator & { globalPrivacyControl?: boolean };
  const token = import.meta.env["VITE_LOVABLE_CONNECTOR_POSTHOG_API_KEY"];
  if (!token || privacyNavigator.globalPrivacyControl || navigator.doNotTrack === "1") {
    return Promise.resolve(null);
  }
  client ??= import("posthog-js").then(({ default: posthog }) => {
    posthog.init(token, {
      api_host: import.meta.env["VITE_LOVABLE_CONNECTOR_POSTHOG_REGION"] === "us"
        ? "https://us.i.posthog.com" : "https://eu.i.posthog.com",
      persistence: "memory",
      disable_persistence: true,
      person_profiles: "never",
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_exceptions: false,
      capture_dead_clicks: false,
      capture_performance: false,
      enable_heatmaps: false,
      capture_heatmaps: false,
      disable_external_dependency_loading: true,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_feature_flags: true,
      save_campaign_params: false,
      save_referrer: false,
      respect_dnt: true,
      before_send: (event) => {
        if (!event) return null;
        // Strip query strings and fragments, including SDK-added initial URLs.
        for (const [key, value] of Object.entries(event.properties)) {
          if (typeof value === "string" && /^https?:\/\//.test(value)) {
            const url = new URL(value);
            event.properties[key] = `${url.origin}${url.pathname}`;
          }
        }
        return event;
      },
    });
    return posthog;
  }).catch(() => null);
  return client;
}

export const CTA_PLACEMENTS = ["header", "hero", "demo", "scope", "process", "calculator", "footer"] as const;
export const DEMO_CATEGORIES = ["inquiries", "invoices", "reports", "scheduling"] as const;

// The complete event list. Properties are fixed labels only: never names, emails,
// free text, dollar inputs, referrers or calendar details.
type AnalyticsEvents = {
  $pageview: undefined;
  contact_form_submitted: undefined;
  review_cta_clicked: { placement: (typeof CTA_PLACEMENTS)[number] };
  demo_selected: { category: (typeof DEMO_CATEGORIES)[number] };
  calculator_used: undefined;
  worksheet_requested: undefined;
  worksheet_delivery_failed: undefined;
};

function safeProperties(properties: Record<string, string> | undefined) {
  const safe: Record<string, string> = {};
  const placement = CTA_PLACEMENTS.find((value) => value === properties?.["placement"]);
  const category = DEMO_CATEGORIES.find((value) => value === properties?.["category"]);
  if (placement) safe["placement"] = placement;
  if (category) safe["category"] = category;
  return safe;
}

// Analytics must never prevent a saved request from reaching its confirmation.
export async function capturePostHog<E extends keyof AnalyticsEvents>(
  event: E,
  pathname: string,
  ...[properties]: AnalyticsEvents[E] extends undefined ? [] : [AnalyticsEvents[E]]
) {
  if (typeof window === "undefined" || pathname.startsWith("/lovable/")) return;
  try {
    const posthog = await getPostHog();
    posthog?.capture(event, {
      $current_url: `${window.location.origin}${pathname}`,
      $pathname: pathname,
      ...safeProperties(properties),
    });
  } catch {
    // Ad blockers and unavailable analytics do not affect the request flow.
  }
}
