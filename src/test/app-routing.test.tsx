import { describe, expect, it } from "vitest";

import { routes } from "@/routes/config";

describe("App routes", () => {
  it("exposes the landing page at /", () => {
    expect(routes.home).toBe("/");
  });
});
