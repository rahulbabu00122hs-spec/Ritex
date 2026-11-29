"use strict";

function finite(value, label) {
  const number = Number(value);
  if (!Number.isFinite(number)) throw new Error(`${label} must be a valid number`);
  return number;
}
function positive(value, label) {
  const number = finite(value, label);
  if (number <= 0) throw new Error(`${label} must be greater than zero`);
  return number;
}
function percent(value, label = "Percentage") {
  const number = finite(value, label);
  if (number < 0 || number > 100) throw new Error(`${label} must be between 0 and 100`);
  return number;
}

function calculateSip(monthlyInvestment, years, annualReturn) {
  const payment = positive(monthlyInvestment, "Monthly investment");
  const duration = positive(years, "Years");
  const rate = finite(annualReturn, "Annual return");
  if (rate < 0 || rate > 100) throw new Error("Annual return must be between 0 and 100");
  const months = Math.round(duration * 12);
  const monthlyRate = rate / 1200;
  const invested = payment * months;
  const futureValue = monthlyRate === 0
    ? invested
    : payment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  return { invested, estimatedValue: futureValue, estimatedGain: futureValue - invested };
}

function calculateEmi(principal, years, annualRate) {
  const amount = positive(principal, "Loan amount");
  const duration = positive(years, "Loan term");
  const rate = finite(annualRate, "Annual interest rate");
  if (rate < 0 || rate > 100) throw new Error("Annual interest rate must be between 0 and 100");
  const months = Math.round(duration * 12);
  const monthlyRate = rate / 1200;
  const emi = monthlyRate === 0
    ? amount / months
    : amount * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
  return { monthlyEmi: emi, totalPayment: emi * months, totalInterest: emi * months - amount };
}

function calculateAge(dateOfBirth, today = new Date()) {
  const birth = new Date(dateOfBirth);
  if (Number.isNaN(birth.getTime())) throw new Error("Enter a valid date of birth");
  const current = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const born = new Date(birth.getFullYear(), birth.getMonth(), birth.getDate());
  if (born > current) throw new Error("Date of birth cannot be in the future");
  let years = current.getFullYear() - born.getFullYear();
  let months = current.getMonth() - born.getMonth();
  let days = current.getDate() - born.getDate();
  if (days < 0) {
    months -= 1;
    days += new Date(current.getFullYear(), current.getMonth(), 0).getDate();
  }
  if (months < 0) { years -= 1; months += 12; }
  return { years, months, days };
}

function calculateBmi(weightKg, heightCm) {
  const weight = positive(weightKg, "Weight");
  const height = positive(heightCm, "Height") / 100;
  return weight / (height * height);
}

function convertLength(value, from, to) {
  const number = finite(value, "Value");
  const units = { mm: 0.001, cm: 0.01, m: 1, km: 1000, inch: 0.0254, ft: 0.3048, mile: 1609.344 };
  if (!(from in units) || !(to in units)) throw new Error("Unsupported length unit");
  return number * units[from] / units[to];
}

function convertTemperature(value, from, to) {
  const number = finite(value, "Temperature");
  const toCelsius = { C: n => n, F: n => (n - 32) * 5 / 9, K: n => n - 273.15 };
  const fromCelsius = { C: n => n, F: n => n * 9 / 5 + 32, K: n => n + 273.15 };
  if (!(from in toCelsius) || !(to in fromCelsius)) throw new Error("Unsupported temperature unit");
  if (from === "K" && number < 0) throw new Error("Kelvin cannot be below absolute zero");
  const celsius = toCelsius[from](number);
  const result = fromCelsius[to](celsius);
  if (to === "K" && result < 0) throw new Error("Temperature cannot be below absolute zero");
  return result;
}

function convertStorage(value, from, to) {
  const number = finite(value, "Value");
  if (number < 0) throw new Error("Storage value cannot be negative");
  const units = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 };
  if (!(from in units) || !(to in units)) throw new Error("Unsupported storage unit");
  return number * units[from] / units[to];
}

function calculateDiscount(price, discountPercent) {
  const amount = positive(price, "Price");
  const discount = percent(discountPercent, "Discount");
  const savings = amount * discount / 100;
  return { salePrice: amount - savings, savings };
}

module.exports = {
  calculateSip, calculateEmi, calculateAge, calculateBmi,
  convertLength, convertTemperature, convertStorage, calculateDiscount
};
