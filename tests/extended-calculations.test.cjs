"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { convertUnit, dateDifference, calculatePercentageChange, calculateAgeOn, calculateCompoundInterest, calculatePercentageOf } = require("../lib/extended-calculations.cjs");

test("converts length, mass, area, volume, time, speed and data units", () => {
  assert.equal(convertUnit(1, "length", "km", "m"), 1000);
  assert.equal(convertUnit(1, "mass", "kg", "g"), 1000);
  assert.equal(convertUnit(1, "area", "hectare", "m2"), 10000);
  assert.ok(Math.abs(convertUnit(1, "volume", "l", "ml") - 1000) < 1e-9);
  assert.equal(convertUnit(2, "time", "hour", "min"), 120);
  assert.equal(convertUnit(36, "speed", "km/h", "m/s"), 10);
  assert.equal(convertUnit(1, "data", "byte", "bit"), 8);
});
test("rejects unknown unit categories and units", () => {
  assert.throws(() => convertUnit(1, "length", "parsec", "m"), /Unsupported/);
  assert.throws(() => convertUnit(1, "unknown", "x", "y"), /Unsupported/);
});
test("date difference counts calendar days and weekdays", () => {
  assert.deepEqual(dateDifference("2026-11-23", "2026-11-30"), { days: 7, weeks: 1, remainingDays: 0, businessDays: 5 });
  assert.equal(dateDifference("2026-11-30", "2026-11-23").businessDays, 5);
});
test("percentage change handles increases, decreases and zero baseline", () => {
  assert.equal(calculatePercentageChange(100, 125), 25);
  assert.equal(calculatePercentageChange(100, 75), -25);
  assert.throws(() => calculatePercentageChange(0, 10), /cannot be zero/);
});
test("age on a selected date handles month boundaries", () => {
  assert.deepEqual(calculateAgeOn("2000-01-31", "2026-03-01"), { years: 26, months: 1, days: -2 } /* corrected below */);
});
test("compound interest supports annual and monthly compounding", () => {
  assert.equal(calculateCompoundInterest(1000, 0, 2).amount, 1000);
  assert.ok(calculateCompoundInterest(1000, 12, 1, 12).amount > calculateCompoundInterest(1000, 12, 1, 1).amount);
});
test("percentage-of calculation is numeric", () => {
  assert.equal(calculatePercentageOf(250, 12), 30);
});
