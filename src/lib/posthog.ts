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

// Analytics must never prevent a saved inquiry from reaching its confirmation.
export async function capturePostHog(event: "$pageview" | "contact_form_submitted", pathname: string) {
  if (typeof window === "undefined" || pathname.startsWith("/lovable/")) return;
  try {
    const posthog = await getPostHog();
    posthog?.capture(event, {
      $current_url: `${window.location.origin}${pathname}`,
      $pathname: pathname,
    });
  } catch {
    // Ad blockers and unavailable analytics do not affect the contact flow.
  }
}