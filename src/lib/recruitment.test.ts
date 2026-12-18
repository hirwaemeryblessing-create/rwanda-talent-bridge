import { describe, expect, it } from "vitest";
import { validateJob, kigaliDateTime, safeInternalLink } from "./recruitment";
const base = { title: "Accountant", description: "Prepare and review financial reports.", positions: 1, min_experience: 2, salary_min: 300000, salary_max: 500000, deadline: "2026-12-31" };
describe("Recruitment forms", () => {
  it("accepts a complete vacancy", () => expect(validateJob(base, "2026-12-17").positions).toBe(1));
  it("rejects a reversed salary range", () => expect(() => validateJob({ ...base, salary_max: 200000 }, "2026-12-17")).toThrow());
  it("rejects expired application deadlines", () => expect(() => validateJob({ ...base, deadline: "2026-12-16" }, "2026-12-17")).toThrow());
  it("requires at least one available position", () => expect(() => validateJob({ ...base, positions: 0 }, "2026-12-17")).toThrow());
  it("stores interview times in Kigali time", () => expect(kigaliDateTime("2026-12-20T10:00")).toBe("2026-12-20T08:00:00.000Z"));
  it("allows only internal notification destinations", () => { expect(safeInternalLink("//example.com")).toBeNull(); expect(safeInternalLink("/jobs/abc")).toBe("/jobs/abc"); });
});
