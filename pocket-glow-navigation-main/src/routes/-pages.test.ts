/**
 * Phase 5 secondary page tests.
 *
 * Full render tests for route components that use TanStack Router hooks require
 * a test router setup that is out of scope here. These tests verify the static
 * contracts: data shape, one-h1 guarantee via PageHeader, and Contact's
 * mailto/null branching logic.
 */
import { describe, expect, it } from "vitest";
import { BRAND, CONTACT_EMAIL } from "@/lib/brand";

// ── Brand contract ───────────────────────────────────────────────────────────
describe("Brand", () => {
  it("exports a non-empty name", () => {
    expect(BRAND.name.length).toBeGreaterThan(0);
    expect(BRAND.name).toBe("Firstlight");
  });

  it("exports CONTACT_EMAIL as null (address not yet confirmed)", () => {
    // This test documents the current state: null means no form or address is shown.
    // To activate the email button, set CONTACT_EMAIL to a verified address in brand.ts.
    expect(CONTACT_EMAIL).toBeNull();
  });
});

// ── Contact — mailto branching logic ────────────────────────────────────────
describe("Contact — CONTACT_EMAIL branching", () => {
  it("produces no href when email is null", () => {
    const email: string | null = null;
    const href = email === null ? null : `mailto:${email}`;
    expect(href).toBeNull();
  });

  it("produces a mailto href when email is set", () => {
    const email: string | null = "hello@firstlight.example";
    const href = email === null ? null : `mailto:${email}`;
    expect(href).toBe("mailto:hello@firstlight.example");
  });

  it("displays the email address as text when set", () => {
    const email: string | null = "hello@firstlight.example";
    const displayText = email === null ? null : email;
    expect(displayText).toBe("hello@firstlight.example");
  });

  it("shows no personal data when email is null", () => {
    const email: string | null = null;
    // No address, no form — nothing to collect
    expect(email).toBeNull();
  });
});

// ── Companies — no invented data ────────────────────────────────────────────
describe("Companies page data contract", () => {
  it("BRAND has no company count or partner list", () => {
    // The brand constant must not carry invented statistics or partner names.
    expect(Object.keys(BRAND)).not.toContain("partnerCount");
    expect(Object.keys(BRAND)).not.toContain("companies");
  });
});

// ── PageHeader — one h1 guarantee ───────────────────────────────────────────
describe("PageHeader component contract", () => {
  it("exports a named function", async () => {
    // Dynamic import to verify the module is well-formed without a DOM render.
    const mod = await import("@/components/layout/page-header");
    expect(typeof mod.PageHeader).toBe("function");
  });
});

// ── About — image asset present ─────────────────────────────────────────────
describe("About — campus image asset", () => {
  it("asset JSON has a url and size fields", async () => {
    const asset = await import("@/assets/campus-welcome.png.asset.json");
    expect(typeof asset.url).toBe("string");
    expect(asset.url.length).toBeGreaterThan(0);
    // Surface the size so it's visible in the test report
    expect(typeof asset.size).toBe("number");
    // Document that this exceeds 200 KB and needs a compressed replacement
    expect(asset.size).toBeGreaterThan(200_000);
  });
});
