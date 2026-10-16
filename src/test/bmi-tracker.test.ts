import { describe, expect, it } from "vitest";
import { bmiCategory, bmiOf, isFutureDate, summarise } from "@/lib/bmi-tracker";
import type { Entry, Profile } from "@/lib/bmi-tracker";

const profile: Profile = { heightCm: 165, prePregnancyKg: 62, desiredKg: 60 };
const entry = (weightKg: number, date: string): Entry => ({ id: date, date, weightKg });

describe("bmiOf", () => {
  it("computes weight in kg divided by height in metres squared", () => {
    expect(bmiOf(74.5, 165)).toBeCloseTo(27.36, 2);
  });
});

describe("bmiCategory", () => {
  it.each([
    [18.4, "Underweight"],
    [22, "Healthy range"],
    [27, "Overweight"],
    [31, "Obesity range"],
  ])("categorises %d as %s", (bmi, category) => {
    expect(bmiCategory(bmi)).toBe(category);
  });
});

describe("isFutureDate", () => {
  it("rejects dates after today", () => {
    expect(isFutureDate("2026-10-17", "2026-10-16")).toBe(true);
  });

  it("allows today and past dates", () => {
    expect(isFutureDate("2026-10-16", "2026-10-16")).toBe(false);
    expect(isFutureDate("2026-09-30", "2026-10-16")).toBe(false);
  });
});

describe("summarise", () => {
  it("shows zero progress and a prompt before any entries", () => {
    const summary = summarise(profile, []);
    expect(summary.progress).toBe(0);
    expect(summary.message.tone).toBe("neutral");
  });

  it("measures progress from the first entry toward the goal", () => {
    const summary = summarise(profile, [entry(78, "2026-10-01"), entry(74.5, "2026-10-08")]);
    expect(summary.progress).toBeCloseTo(3.5 / 18, 5);
  });

  it("reports the start, kg lost and kg still to go", () => {
    const summary = summarise(profile, [entry(78, "2026-10-01"), entry(74.5, "2026-10-08")]);
    expect(summary.startKg).toBe(78);
    expect(summary.kgLost).toBeCloseTo(3.5, 5);
    expect(summary.kgToGoal).toBeCloseTo(14.5, 5);
  });

  it("reports a negative kg lost when the weight went up", () => {
    const summary = summarise(profile, [entry(78, "2026-10-01"), entry(79, "2026-10-08")]);
    expect(summary.kgLost).toBeCloseTo(-1, 5);
  });

  it("never reports a negative kg still to go after passing the goal", () => {
    const summary = summarise(profile, [entry(78, "2026-10-01"), entry(59, "2026-10-08")]);
    expect(summary.kgToGoal).toBe(0);
  });

  it("celebrates when within 1 kg of the before-pregnancy weight", () => {
    const summary = summarise(profile, [entry(63, "2026-10-01"), entry(62.5, "2026-10-08")]);
    expect(summary.message.tone).toBe("celebrate");
  });

  it("uses a gentle message when the weight went up", () => {
    const summary = summarise(profile, [entry(74, "2026-10-01"), entry(75, "2026-10-08")]);
    expect(summary.message.tone).toBe("gentle");
  });
});
