import { describe, expect, it } from "vitest";
import { BOXES, BUNDLE_LANGUAGES, isBoxOpen, languageReward, rollBox } from "./boxes";
import { isLimited } from "./languages";

describe("limited four-language reward", () => {
  it("awards Galician, Quechua, Navajo and Welsh together", () => {
    const reward = languageReward("heritage-bundle", []);
    expect(reward.unlocked).toEqual(["gl", "qu", "nv", "cy"]);
    expect(reward.added).toHaveLength(4);
    expect(reward.dup).toBe(false);
  });
  it("marks all four languages limited and removes permanent-box access", () => {
    for (const code of BUNDLE_LANGUAGES) {
      expect(isLimited(code)).toBe(true);
      expect(BOXES.filter((b) => !b.end).flatMap((b) => b.items).some((i) => i.code === code)).toBe(false);
    }
  });
  it("gives exactly one shield when the entire bundle is already owned", () => {
    const reward = languageReward("heritage-bundle", [...BUNDLE_LANGUAGES]);
    expect(reward.dup).toBe(true);
    expect(reward.shields).toBe(1);
    expect(reward.unlocked).toHaveLength(4);
  });
  it("fills partially owned bundles without duplicate languages or a shield", () => {
    const reward = languageReward("heritage-bundle", ["gl", "cy"]);
    expect(reward.added).toEqual(["qu", "nv"]);
    expect(reward.unlocked).toHaveLength(4);
    expect(reward.shields).toBe(0);
  });
  it("has a 100% bundle chance and respects its limited date window", () => {
    const box = BOXES.find((b) => b.id === "heritage");
    if (!box) throw new Error("Missing limited box");
    expect(box.items).toEqual([{ code: "heritage-bundle", pct: 100 }]);
    expect(rollBox(box, 0)).toBe("heritage-bundle");
    expect(rollBox(box, 0.99999)).toBe("heritage-bundle");
    expect(isBoxOpen(box, "2026-11-30")).toBe(false);
    expect(isBoxOpen(box, "2026-12-01")).toBe(true);
    expect(isBoxOpen(box, "2026-12-10")).toBe(true);
    expect(isBoxOpen(box, "2026-12-11")).toBe(false);
  });
  it("keeps every box probability table at 100%", () => {
    for (const box of BOXES) expect(box.items.reduce((sum, i) => sum + i.pct, 0)).toBe(100);
  });
});