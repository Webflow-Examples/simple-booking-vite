import { describe, expect, it } from "vitest";
import { providers, services } from "../data";

describe("seed data integrity", () => {
  it("has unique service ids", () => {
    const ids = services.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique provider ids", () => {
    const ids = providers.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("provider serviceIds reference real services", () => {
    const serviceIds = new Set(services.map((s) => s.id));
    for (const p of providers) {
      for (const id of p.serviceIds) {
        expect(serviceIds.has(id)).toBe(true);
      }
    }
  });

  it("every online service has at least one provider", () => {
    const onlineServices = services.filter((s) => s.mode === "online");
    for (const service of onlineServices) {
      const eligible = providers.filter((p) => p.serviceIds.includes(service.id));
      expect(eligible.length).toBeGreaterThan(0);
    }
  });
});
