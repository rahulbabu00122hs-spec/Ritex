"use strict";

function finite(value, label = "Value") {
  const n = Number(value);
  if (!Number.isFinite(n)) throw new Error(label + " must be a valid number");
  return n;
}
function positive(value, label = "Value") {
  const n = finite(value, label);
  if (n <= 0) throw new Error(label + " must be greater than zero");
  return n;
}
const UNIT_GROUPS = {
  length: { mm: .001, cm: .01, m: 1, km: 1000, inch: .0254, in: .0254, ft: .3048, yd: .9144, mile: 1609.344 },
  mass: { mg: .001, g: 1, kg: 1000, tonne: 1e6, oz: 28.349523125, lb: 453.59237 },
  area: { 'mm2': 1e-6, 'cm2': 1e-4, m2: 1, km2: 1e6, hectare: 1e4, acre: 4046.8564224, ft2: .09290304 },
  volume: { ml: .001, l: 1, litre: 1, m3: 1000, tsp: .0049289216, tbsp: .0147867648, cup: .2365882365, gallon: 3.785411784 },
  time: { ms: .001, s: 1, sec: 1, min: 60, minute: 60, hr: 3600, hour: 3600, day: 86400, week: 604800 },
  speed: { 'm/s': 1, 'km/h': 1/3.6, mph: .44704, knot: .514444 },
  data: { bit: 1, byte: 8, kb: 8000, mb: 8e6, gb: 8e9, kib: 8192, mib: 8388608, gib: 8589934592 }
};
function convertUnit(value, group, from, to) {
  const units = UNIT_GROUPS[group];
  if (!units) throw new Error("Unsupported unit category");
  const a = String(from).toLowerCase(), b = String(to).toLowerCase();
  if (!(a in units) || !(b in units)) throw new Error("Unsupported " + group + " unit");
  return finite(value) * units[a] / units[b];
}
function dateDifference(startValue, endValue) {
  const start = new Date(startValue), end = new Date(endValue);
  if (!Number.isFinite(+start) || !Number.isFinite(+end)) throw new Error("Enter two valid dates (YYYY-MM-DD)");
  const startUtc = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
  const endUtc = Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate());
  const days = Math.round(Math.abs(endUtc - startUtc) / 86400000);
  let businessDays = 0;
  const direction = endUtc >= startUtc ? 1 : -1;
  for (let d = startUtc; direction > 0 ? d < endUtc : d > endUtc; d += direction * 86400000) {
    const weekday = new Date(d).getUTCDay();
    if (weekday !== 0 && weekday !== 6) businessDays++;
  }
  return { days, weeks: Math.floor(days / 7), remainingDays: days % 7, businessDays };
}
function calculatePercentageChange(oldValue, newValue) {
  const oldN = finite(oldValue, "Original value"), newN = finite(newValue, "New value");
  if (oldN === 0) throw new Error("Original value cannot be zero");
  return ((newN - oldN) / Math.abs(oldN)) * 100;
}
function calculateAgeOn(dateOfBirth, onDate) {
  const birth = new Date(dateOfBirth), target = new Date(onDate);
  if (!Number.isFinite(+birth) || !Number.isFinite(+target)) throw new Error("Enter valid dates");
  if (birth > target) throw new Error("Date of birth cannot be after the selected date");
  let monthsTotal = (target.getUTCFullYear() - birth.getUTCFullYear()) * 12 + target.getUTCMonth() - birth.getUTCMonth();
  const makeAnchor = (offset) => {
    const y = birth.getUTCFullYear() + Math.floor((birth.getUTCMonth() + offset) / 12);
    const m = (birth.getUTCMonth() + offset + 1200) % 12;
    const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return Date.UTC(y, m, Math.min(birth.getUTCDate(), lastDay));
  };
  if (makeAnchor(monthsTotal) > Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate())) monthsTotal--;
  const anchor = makeAnchor(monthsTotal);
  const targetUtc = Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate());
  const years = Math.floor(monthsTotal / 12);
  const months = monthsTotal % 12;
  const days = Math.round((targetUtc - anchor) / 86400000);
  return { years, months, days };
}
function calculateCompoundInterest(principal, annualRate, years, compoundsPerYear = 1) {
  const p = positive(principal, "Principal"), r = finite(annualRate, "Annual rate");
  const t = positive(years, "Years"), n = positive(compoundsPerYear, "Compounds per year");
  if (r < 0 || r > 1000) throw new Error("Annual rate must be between 0 and 1000");
  const amount = p * Math.pow(1 + r / (100 * n), n * t);
  return { principal: p, amount, interest: amount - p };
}
function calculatePercentageOf(value, percentage) {
  return finite(value) * finite(percentage, "Percentage") / 100;
}
module.exports = { UNIT_GROUPS, convertUnit, dateDifference, calculatePercentageChange, calculateAgeOn, calculateCompoundInterest, calculatePercentageOf };
