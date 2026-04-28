import { describe, expect, it } from "vitest";
import { depositAmount, formatSlot, generateSlots } from "../slots";

describe("generateSlots", () => {
  // Pinned to a Monday so the 7-day window is deterministic across CI/timezones.
  const monday = new Date("2026-04-27T12:00:00.000Z");

  it("produces only weekday slots within the next 7 days", () => {
    const slots = generateSlots("dr-lee", monday);

    expect(slots.length).toBeGreaterThan(0);
    for (const s of slots) {
      const dow = new Date(s.iso).getDay();
      expect(dow).not.toBe(0); // Sunday
      expect(dow).not.toBe(6); // Saturday
    }
  });

  it("tags each slot with the requested provider id", () => {
    const slots = generateSlots("dr-kim", monday);
    expect(slots.every((s) => s.providerId === "dr-kim")).toBe(true);
  });
});

describe("depositAmount", () => {
  it("returns 0 when there is no deposit", () => {
    expect(depositAmount(140, "none")).toBe(0);
  });

  it("returns half the price for fifty-percent", () => {
    expect(depositAmount(140, "fifty-percent")).toBe(70);
  });

  it("returns the full price for full prepayment", () => {
    expect(depositAmount(600, "full")).toBe(600);
  });
});

describe("formatSlot", () => {
  it("returns a non-empty human-readable string", () => {
    const out = formatSlot("2026-04-27T14:00:00.000Z");
    expect(out.length).toBeGreaterThan(0);
    expect(typeof out).toBe("string");
  });
});
