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
      enable_heatmaps: false,
      capture_heatmaps: false,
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
export type ButtonLocation = 'header' | 'hero' | 'selector' | 'panel' | 'calculator' | 'about' | 'closing' | 'service' | 'how-it-works' | 'home-services' | 'operations-review' | 'review';
export type AnalyticsEvent = '$pageview' | 'contact_form_submitted' | 'ai_path_selected' | 'demo_selected' | 'consultation_clicked' | 'booking_click';
export function safeAnalyticsProperties(properties: Record<string, unknown>) {
  const allowed: Record<string, string> = {};
  const categories: Record<string, readonly string[]> = { path: ['curious','daily','all-in','unsure'], scenario: ['inquiries','invoices','reports','scheduling'], location: ['header','hero','selector','panel','calculator','about','closing','service','how-it-works','home-services','operations-review','review'] };
  for (const [key, values] of Object.entries(categories)) { const value=properties[key]; if(typeof value==='string' && values.includes(value)) allowed[key]=value; }
  // Friendly pillar name alongside the stable path key, for selection and saved-request reports.
  const pillar={curious:'explore',daily:'automate','all-in':'build'}[allowed['path']??''];
  if(pillar) allowed['pillar']=pillar;
  return allowed;
}
export async function capturePostHog(event: AnalyticsEvent, pathname: string, properties: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || pathname.startsWith("/lovable/")) return;
  try {
    const posthog = await getPostHog();
    posthog?.capture(event, {
      $current_url: `${window.location.origin}${pathname}`,
      $pathname: pathname,
      ...safeAnalyticsProperties(properties),
    });
  } catch {
    // Ad blockers and unavailable analytics do not affect the contact flow.
  }
}