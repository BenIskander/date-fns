import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { arEG } from "./index.ts";

describe("ar-EG flexible day periods", () => {
  const periods = ["morning", "afternoon", "evening", "night"] as const;

  for (const width of ["abbreviated", "wide", "narrow"] as const) {
    for (const period of periods) {
      it(`recognizes the ${width} ${period} label before a time`, () => {
        const label = arEG.localize.dayPeriod(period, {
          width,
          context: "formatting",
        });
        expect(arEG.match.dayPeriod(`${label} 7`, { width })).toEqual({
          value: period,
          rest: " 7",
        });
      });
    }
  }

  it("keeps an evening hour when reading a formatted time", () => {
    const date = new Date(2026, 11, 20, 19);
    const options = { locale: arEG };
    const text = format(date, "h B", options);
    expect(parse(text, "h B", date, options)).toEqual(date);
  });
});
