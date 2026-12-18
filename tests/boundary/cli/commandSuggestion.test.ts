import { expect, it } from "vitest";
import { suggestCommand } from "../../../src/cli/commandSuggestion.js";

it("keeps the first suggestion on tied scores across match kinds", () => {
  const prefix = "qorvex" + "x".repeat(101);
  expect(suggestCommand("QORVEX", ["xrea", prefix])).toBe("xrea");
  expect(suggestCommand("QORVEX", [prefix, "xrea"])).toBe(prefix);
  expect(suggestCommand("qorvex", ["rex", "red"])).toBe("rex");
});

it("scores lowercased names but keeps the original input threshold", () => {
  expect(suggestCommand("İ", ["ix", "İz"])).toBe("İz");
  expect(suggestCommand("İİİİ", ["İİi"])).toBeUndefined();
});
