import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each([
    ["/", "/"],
    ["/about", "/about"],
    ["/admin", "/admin"],
    ["/companies", "/companies"],
    ["/companies/example-id", "/companies/$companyId"],
    ["/companies/example-id/drives/example-drive", "/companies/$companyId/drives/$driveId"],
    ["/contact", "/contact"],
    ["/dashboard", "/dashboard"],
    ["/interview-experiences", "/interview-experiences"],
    ["/interview-experiences/example-id", "/interview-experiences/$experienceId"],
    ["/opportunities", "/opportunities/"],
    ["/opportunities/", "/opportunities/"],
    ["/opportunities/example-id", "/opportunities/$id"],
    ["/placement-insights", "/placement-insights"],
    ["/preparation", "/preparation"],
    ["/recruiter", "/recruiter"],
  ])("matches %s to its registered page", (pathname, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(pathname);

    expect(matches.at(-1)?.routeId).toBe(routeId);
  });

  it("matches the opportunities layout when opening its index", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/opportunities");

    expect(matches.some(({ routeId }) => routeId === "/opportunities")).toBe(true);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
