import { describe, it, expect } from "vitest";
import { queryMatchesProviderOnly } from "./model-picker-filter";

describe("queryMatchesProviderOnly", () => {
  it("returns true when the query finds the provider but no model id (issue #65374)", () => {
    // Reproduces the exact case from the issue: typing "qvenddg" locates the
    // "QVENDDG Build" provider, but none of its Vendorb model ids contain "qvenddg".
    const provider = { name: "QVENDDG Build", slug: "qvenddg-build" };
    const models = ["vendorb-vendoraq-4.5", "vendorb-vendoraq-4", "vendorb-vendorar-4.5"];

    expect(queryMatchesProviderOnly(provider, models, "qvenddg")).toBe(true);
  });

  it("returns false when the query also matches a model id — keeps normal filtering", () => {
    const provider = { name: "QVENDDG Build", slug: "qvenddg-build" };
    const models = ["vendorb-vendoraq-4.5", "vendorb-vendoraq-4", "vendorb-vendorar-4.5"];

    expect(queryMatchesProviderOnly(provider, models, "vendoraq")).toBe(false);
  });

  it("returns false when the query does not match the provider at all", () => {
    const provider = { name: "QVENDDG Build", slug: "qvenddg-build" };
    const models = ["vendorb-vendoraq-4.5"];

    expect(queryMatchesProviderOnly(provider, models, "vendorc")).toBe(false);
  });

  it("returns false for an empty query", () => {
    const provider = { name: "QVENDDG Build", slug: "qvenddg-build" };
    const models = ["vendorb-vendoraq-4.5"];

    expect(queryMatchesProviderOnly(provider, models, "")).toBe(false);
  });

  it("returns false when there is no selected provider", () => {
    expect(queryMatchesProviderOnly(null, ["vendorb-vendoraq-4.5"], "qvenddg")).toBe(false);
  });
});
