import { describe, expect, it } from "vitest";
import { dailyTip } from "@/lib/home-tips";
import type { Weather } from "@/lib/ai/live-context";

const wx = (p: Partial<Weather>): Weather => ({ city: "Delhi", ...p });

describe("dailyTip", () => {
  it("warns hard when the air is very unhealthy", () => {
    const t = dailyTip({ name: "Bruno", species: "dog", month: 11, weather: wx({ air: { aqi: 320, band: "hazardous", pm25: 200 } }) });
    expect(t.tone).toBe("bad");
    expect(t.text).toContain("Bruno");
    expect(t.chip).toContain("AQI 320");
  });
  it("tells dogs to avoid midday walks in extreme heat", () => {
    const t = dailyTip({ name: "Bruno", species: "dog", month: 5, weather: wx({ now: { temp: 41, feels: 44, humidity: 20, sky: "clear" } }) });
    expect(t.tone).toBe("bad");
    expect(t.text).toMatch(/before 8 am/);
  });
  it("gives cats different advice from dogs", () => {
    const dog = dailyTip({ name: "X", species: "dog", month: 5, weather: wx({ now: { temp: 41, feels: 44, humidity: 20, sky: "clear" } }) });
    const cat = dailyTip({ name: "X", species: "cat", month: 5, weather: wx({ now: { temp: 41, feels: 44, humidity: 20, sky: "clear" } }) });
    expect(cat.text).not.toBe(dog.text);
  });
  it("is cheerful on a good day", () => {
    const t = dailyTip({ name: "Mochi", species: "cat", month: 2, weather: wx({ now: { temp: 24, feels: 24, humidity: 40, sky: "clear" }, air: { aqi: 60, band: "moderate", pm25: 18 } }) });
    expect(t.tone).toBe("ok");
  });
  it("falls back to the season note without live weather", () => {
    const t = dailyTip({ name: "Bruno", species: "dog", month: 12, weather: null });
    expect(t.tone).toBe("neutral");
    expect(t.chip).toBeNull();
    expect(t.text.length).toBeGreaterThan(20);
  });
});
