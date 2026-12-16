import { beforeEach, describe, expect, it, vi } from "vitest";

const sdk = vi.hoisted(() => ({ init: vi.fn(), capture: vi.fn() }));
vi.mock("posthog-js", () => ({ default: sdk }));

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.stubEnv("VITE_LOVABLE_CONNECTOR_POSTHOG_API_KEY", "phc_test");
  vi.stubEnv("VITE_LOVABLE_CONNECTOR_POSTHOG_REGION", "us");
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false });
  Object.defineProperty(navigator, "doNotTrack", { configurable: true, value: "0" });
});

describe("PostHog", () => {
  it("initializes once and captures visits and saved inquiries without form details", async () => {
    const { capturePostHog } = await import("@/lib/posthog");
    await capturePostHog("$pageview", "/");
    await capturePostHog("contact_form_submitted", "/");
    expect(sdk.init).toHaveBeenCalledTimes(1);
    expect(sdk.init).toHaveBeenCalledWith("phc_test", expect.objectContaining({
      api_host: "https://us.i.posthog.com", autocapture: false,
      disable_session_recording: true, disable_persistence: true, person_profiles: "never",
    }));
    expect(sdk.capture).toHaveBeenNthCalledWith(2, "contact_form_submitted", {
      $current_url: `${window.location.origin}/`, $pathname: "/",
    });
  });

  it("sends only fixed labels with invitation and example events", async () => {
    const { capturePostHog } = await import("@/lib/posthog");
    await capturePostHog("review_cta_clicked", "/", { placement: "hero" });
    await capturePostHog("demo_selected", "/", { category: "invoices", email: "sam@example.com" } as never);
    expect(sdk.capture).toHaveBeenNthCalledWith(1, "review_cta_clicked", {
      $current_url: `${window.location.origin}/`, $pathname: "/", placement: "hero",
    });
    expect(sdk.capture).toHaveBeenNthCalledWith(2, "demo_selected", {
      $current_url: `${window.location.origin}/`, $pathname: "/", category: "invoices",
    });
  });

  it("does not collect events when Global Privacy Control is enabled", async () => {
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    const { capturePostHog } = await import("@/lib/posthog");
    await capturePostHog("$pageview", "/");
    expect(sdk.init).not.toHaveBeenCalled();
    expect(sdk.capture).not.toHaveBeenCalled();
  });

  it("does not interfere with submission when analytics fails", async () => {
    sdk.capture.mockImplementationOnce(() => { throw new Error("Blocked"); });
    const { capturePostHog } = await import("@/lib/posthog");
    await expect(capturePostHog("contact_form_submitted", "/")).resolves.toBeUndefined();
  });
});