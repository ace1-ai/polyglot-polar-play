import { describe, expect, it } from "vitest";
import { AVATAR_TEAMS, canChoosePass, chooseReward, PASS2_LANGUAGES, passProgress } from "./season-passes";

const chapters = (lang = "en", level = "a1", prefix = "") => Array.from({ length: 10 }, (_, i) => `${lang}:${prefix}${level}-${i + 1}`);
describe("season rewards", () => {
  it("requires all ten chapters, not nine", () => {
    expect(canChoosePass(chapters().slice(0, 9), null)).toBe(false);
    expect(canChoosePass(chapters(), null)).toBe(true);
  });
  it("accepts each of the six CEFR levels", () => {
    for (const level of ["a1", "a2", "b1", "b2", "c1", "c2"]) expect(canChoosePass(chapters("ja", level), null)).toBe(true);
  });
  it("does not mix languages, subjects, levels, duplicates or invalid chapters", () => {
    const mixed = [...chapters().slice(0, 5), ...chapters("ja").slice(5), ...chapters("en", "a2").slice(5), ...chapters("en", "a1", "g-").slice(5), "en:a1-11", "en:a1-0"];
    expect(canChoosePass(mixed, null)).toBe(false);
    expect(passProgress(Array(10).fill("en:a1-1"))[0]?.count).toBe(1);
  });
  it("allows exactly one of Coventry, Hull or Ipswich for avatar season one", () => {
    expect(AVATAR_TEAMS.map((t) => t.id)).toEqual(["coventry", "hull", "ipswich"]);
    expect(chooseReward(chapters(), null, "hull", AVATAR_TEAMS.map((t) => t.id))).toBe("hull");
    expect(chooseReward(chapters("en", "c2"), "hull", "ipswich", AVATAR_TEAMS.map((t) => t.id))).toBeNull();
    expect(chooseReward(chapters(), null, "other", AVATAR_TEAMS.map((t) => t.id))).toBeNull();
  });
  it("allows exactly one of Kyrgyz or Turkmen independently of the avatar", () => {
    expect(PASS2_LANGUAGES).toEqual(["ky", "tk"]);
    expect(chooseReward(chapters(), null, "ky", PASS2_LANGUAGES)).toBe("ky");
    expect(chooseReward(chapters(), "ky", "tk", PASS2_LANGUAGES)).toBeNull();
  });
  it("counts full grammar and vocabulary courses", () => {
    expect(canChoosePass(chapters("de", "b2", "g-"), null)).toBe(true);
    expect(canChoosePass(chapters("de", "b2", "v-"), null)).toBe(true);
  });
});