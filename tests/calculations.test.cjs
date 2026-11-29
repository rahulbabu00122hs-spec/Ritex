"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateSip, calculateEmi, calculateAge, calculateBmi,
  convertLength, convertTemperature, convertStorage, calculateDiscount
} = require("../lib/calculations.cjs");

test("SIP handles zero return and positive compounding", () => {
  assert.equal(calculateSip(1000, 1, 0).estimatedValue, 12000);
  assert.ok(calculateSip(1000, 10, 12).estimatedValue > 120000);
});
test("EMI handles zero interest and rejects zero term", () => {
  assert.equal(calculateEmi(120000, 1, 0).monthlyEmi, 10000);
  assert.throws(() => calculateEmi(120000, 0, 8), /greater than zero/);
});
test("age returns years, months and days and rejects future dates", () => {
  assert.deepEqual(calculateAge("2000-01-15", new Date(2026, 0, 20)), { years: 26, months: 0, days: 5 });
  assert.throws(() => calculateAge("2030-01-01", new Date(2026, 0, 1)), /future/);
});
test("BMI validates positive measurements", () => {
  assert.equal(calculateBmi(70, 175), 70 / (1.75 ** 2));
  assert.throws(() => calculateBmi(70, 0), /greater than zero/);
});
test("length conversion supports both directions", () => {
  assert.equal(convertLength(1, "km", "m"), 1000);
  assert.equal(convertLength(100, "cm", "m"), 1);
});
test("temperature conversion uses explicit source and target units", () => {
  assert.equal(convertTemperature(0, "C", "F"), 32);
  assert.equal(convertTemperature(32, "F", "C"), 0);
  assert.equal(convertTemperature(0, "C", "K"), 273.15);
  assert.throws(() => convertTemperature(-1, "K", "C"), /absolute zero/);
});
test("storage conversion uses binary units", () => {
  assert.equal(convertStorage(1, "GB", "MB"), 1024);
  assert.equal(convertStorage(1024, "KB", "MB"), 1);
});
test("discount returns sale price and savings", () => {
  assert.deepEqual(calculateDiscount(1000, 20), { salePrice: 800, savings: 200 });
  assert.throws(() => calculateDiscount(1000, 101), /between 0 and 100/);
});
