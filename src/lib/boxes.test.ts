import { describe, expect, it } from "vitest";
import { BOXES, isBoxOpen, rollBox, ticketsEarned } from "./boxes";

const africa = BOXES.find((b) => b.id === "africa")!;
const baltic = BOXES.find((b) => b.id === "baltic")!;
const pct = (b: typeof africa) => Object.fromEntries(b.items.map((i) => [i.code, i.pct]));

describe("boxes", () => {
  it("africa odds", () => {
    expect(pct(africa)).toEqual({ aa: 25, ber: 25, so: 15, ti: 15, rw: 10, zu: 4, am: 3, af: 3 });
  });
  it("baltic odds", () => {
    expect(pct(baltic)).toEqual({ et: 30, lv: 30, lt: 30, fi: 10 });
  });
  it("africa box lasts 10 days, baltic permanent", () => {
    expect(isBoxOpen(africa, "2026-11-10")).toBe(true);
    expect(isBoxOpen(africa, "2026-11-11")).toBe(false);
    expect(isBoxOpen(baltic, "2030-01-01")).toBe(true);
  });
  it("roll maps cumulative ranges", () => {
    expect(rollBox(baltic, 0.95)).toBe("fi");
    expect(rollBox(africa, 0.99)).toBe("af");
  });
  it("3 lessons = 1 ticket, plus attendance tickets", () => {
    expect(ticketsEarned(2, 0)).toBe(0);
    expect(ticketsEarned(6, 1)).toBe(3);
  });
});
