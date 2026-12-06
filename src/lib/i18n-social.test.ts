import { describe, expect, it } from "vitest";
import { friendErrorText, socialText } from "./i18n-social";

describe("friends and season pass subtitles", () => {
  it("translates friend and avatar labels into English", () => {
    expect(socialText("en", "friends")).toBe("Add friends");
    expect(socialText("en", "avatarSeason1")).toBe("⚽ Avatar Season 1");
    expect(socialText("en", "languagePass2")).toBe("🌍 Language Pass 2");
  });

  it("uses Korean for Korean and for every other subtitle language", () => {
    expect(socialText("ko", "friends")).toBe("친구 추가");
    for (const ui of ["zh", "ja", "de", "es", "fr", "ru", "ar", "id"] as const) {
      expect(socialText(ui, "friends")).toBe("친구 추가");
      expect(socialText(ui, "avatarPass")).toBe("아바타 · 패스");
    }
  });

  it("fills dynamic names and progress in the selected language", () => {
    expect(socialText("en", "friendCodeOf", { name: "Ro" })).toBe("Ro's friend code");
    expect(socialText("en", "chaptersOfTen", { count: 7 })).toBe("7 / 10 chapters");
  });

  it("translates known friend errors without exposing server-only wording", () => {
    expect(friendErrorText("en", new Error("친구 코드를 확인해 주세요. 친구도 친구 페이지를 한 번 열어야 합니다."))).toContain("Check the friend code");
    expect(friendErrorText("en", new Error("unexpected"))).toBe("Please try again.");
  });
});
