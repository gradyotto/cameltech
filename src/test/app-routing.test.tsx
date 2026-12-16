import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it("matches the /thank-you confirmation page and excludes it from the sitemap", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/thank-you");
    expect(matches.at(-1)?.routeId).toBe("/thank-you");
    expect(router.routesById["/thank-you"].options.staticData?.sitemap).toBe(false);
  });
  it("matches /review and includes it in the sitemap", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/review");
    expect(matches.at(-1)?.routeId).toBe("/review");
    expect(router.routesById["/review"].options.staticData?.sitemap).toBe(true);
  });
});
