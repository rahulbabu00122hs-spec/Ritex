"use client";

import { useState } from "react";
// @ts-ignore - CommonJS utility module shared with the Node test suite.
import extended from "../../lib/extended-calculations.cjs";

type Props = { name: string };

function slugify(value: string) {
  return value.toLowerCase().trim().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function numbers(value: string) {
  const list = value.split(/[\s,;]+/).filter(Boolean).map(Number);
  if (!list.length || list.some((n) => !Number.isFinite(n))) throw new Error("Enter valid numbers separated by commas.");
  return list;
}
function runTool(name: string, input: string, second: string) {
  const n = name.toLowerCase();
  const text = input;
  const lines = text.split(/\r?\n/);
  if (/^age calculator$/.test(n.trim())) {
    const target = second.trim() || new Date().toISOString().slice(0, 10);
    const age = extended.calculateAgeOn(text.trim(), target);
    return `${age.years} years, ${age.months} months, ${age.days} days`;
  }
  if (/date difference|business day/.test(n)) {
    const [start, end] = lines.map(x => x.trim());
    const diff = extended.dateDifference(start, end);
    return `Calendar days: ${diff.days}\nWeeks: ${diff.weeks} weeks and ${diff.remainingDays} days\nBusiness days (Mon–Fri): ${diff.businessDays}`;
  }
  if (/percentage change/.test(n)) {
    const [before, after] = numbers(text);
    return `Percentage change: ${extended.calculatePercentageChange(before, after).toFixed(2)}%`;
  }
  if (/compound interest/.test(n)) {
    const [principal, rate, years, frequency = 1] = numbers(text);
    const result = extended.calculateCompoundInterest(principal, rate, years, frequency);
    return `Maturity amount: ${result.amount.toFixed(2)}\nInterest earned: ${result.interest.toFixed(2)}`;
  }
  const unitGroups: Array<[RegExp, string]> = [
    [/mass|weight converter/, "mass"], [/area converter/, "area"],
    [/volume converter/, "volume"], [/time converter/, "time"],
    [/speed converter/, "speed"], [/data (?:rate|transfer|unit) converter/, "data"]
  ];
  const unitMatch = unitGroups.find(([pattern]) => pattern.test(n));
  if (unitMatch) {
    const [value, from] = text.trim().split(/\s+/);
    const to = second.trim();
    if (!from || !to) throw new Error("Enter value and source unit in the first field (e.g. 5 kg), then target unit in Additional input.");
    const converted = extended.convertUnit(value, unitMatch[1], from, to);
    return `${value} ${from} = ${Number(converted.toPrecision(10))} ${to}`;
  }
  const words = text.trim() ? text.trim().split(/\s+/) : [];
  if (/word count|character count|line count|sentence length|reading time|typing speed|\bwpm\b|readability/.test(n)) {
    const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
    const chars = text.length;
    const wordCount = words.length;
    if (n.includes("character")) return `Characters: ${chars}\nWithout spaces: ${text.replace(/\s/g, "").length}`;
    if (n.includes("line")) return `Lines: ${text ? lines.length : 0}\nNon-empty lines: ${lines.filter(x => x.trim()).length}`;
    if (n.includes("sentence length")) return sentences.map((s,i)=>`Sentence ${i+1}: ${s.trim().split(/\s+/).filter(Boolean).length} words`).join("\n") || "No sentences found.";
    if (n.includes("reading time")) return `Words: ${wordCount}\nEstimated reading time: ${Math.max(1,Math.ceil(wordCount/200))} minute(s) at 200 WPM.`;
    if (n.includes("typing speed") || n.includes("wpm")) return `Words: ${wordCount}\nEstimated one-minute typing speed: ${wordCount} WPM (paste a one-minute sample for a meaningful result).`;
    if (n.includes("readability")) return `Words: ${wordCount}\nSentences: ${sentences.length}\nAverage words per sentence: ${sentences.length ? (wordCount/sentences.length).toFixed(1) : "0"}`;
    return `Words: ${wordCount}\nCharacters: ${chars}\nCharacters (no spaces): ${text.replace(/\s/g,"").length}\nSentences: ${sentences.length}\nParagraphs: ${text.trim() ? text.trim().split(/\n\s*\n/).length : 0}`;
  }
  if (/text sort/.test(n)) return [...lines].sort((a,b)=>a.localeCompare(b)).join("\n");
  if (/remove duplicate|duplicate row/.test(n)) return [...new Set(lines)].join("\n");
  if (/text reverse/.test(n)) return [...text].reverse().join("");
  if (/text slug|\bslug\b/.test(n)) return slugify(text);
  if (/text cleanup/.test(n)) return text.split("\n").map(x=>x.trim().replace(/\s+/g," ")).filter(Boolean).join("\n");
  if (/text diff/.test(n)) { const other=second.split(/\r?\n/); const max=Math.max(lines.length,other.length); return Array.from({length:max},(_,i)=>lines[i]===other[i]?`  ${lines[i]??""}`:`- ${lines[i]??""}\n+ ${other[i]??""}`).join("\n"); }
  if (/json/.test(n)) { const parsed=JSON.parse(text); return /minif/.test(n) ? JSON.stringify(parsed) : JSON.stringify(parsed,null,2); }
  if (/url encode/.test(n)) return encodeURIComponent(text);
  if (/url decode/.test(n)) return decodeURIComponent(text);
  if (/base64/.test(n)) return /decode/.test(n) ? decodeURIComponent(escape(atob(text.trim()))) : btoa(unescape(encodeURIComponent(text)));
  if (/regex/.test(n)) { const [pattern,flags=""]=second.split("\n"); const re=new RegExp(pattern || "",flags); return lines.map((line,i)=>re.test(line)?`Line ${i+1}: ${line}`:null).filter(Boolean).join("\n") || "No matches."; }
  if (/html/.test(n)) return /minif/.test(n) ? text.replace(/>\s+</g,"><").trim() : text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  if (/css|javascript|sql|xml/.test(n)) { if (/valid/.test(n) && /json/.test(n)) JSON.parse(text); return text.trim(); }
  if (/password strength/.test(n)) { const score=[text.length>=12,/[a-z]/.test(text),/[A-Z]/.test(text),/[0-9]/.test(text),/[^A-Za-z0-9]/.test(text)].filter(Boolean).length; return `Strength: ${["Very weak","Weak","Fair","Good","Strong","Very strong"][score]} (${score}/5)\nLength: ${text.length}`; }
  if (/password|passphrase|random token/.test(n)) { const len=Math.min(128,Math.max(8,Number(second)||20)); const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*"; const bytes=crypto.getRandomValues(new Uint8Array(len)); return Array.from(bytes,b=>chars[b%chars.length]).join(""); }
  if (/uuid/.test(n)) return crypto.randomUUID();
  if (/hash|checksum/.test(n)) return crypto.subtle.digest("SHA-256",new TextEncoder().encode(text)).then(buf=>Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,"0")).join(""));
  if (/text redaction/.test(n)) return text.replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g,"[REDACTED EMAIL]").replace(/\b\+?\d[\d\s().-]{7,}\d\b/g,"[REDACTED PHONE]");
  if (/percentage/.test(n)) { const [a,b]=numbers(text); return `${b}% of ${a} = ${a*b/100}\n${a} is ${a ? (b/a*100).toFixed(2) : "—"}% of ${b}`; }
  if (/average|median|mode|standard deviation/.test(n)) { const a=numbers(text).sort((x,y)=>x-y); const mean=a.reduce((x,y)=>x+y,0)/a.length; if(n.includes("median")) return String(a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2); if(n.includes("mode")) {const counts=new Map<number,number>();a.forEach(x=>counts.set(x,(counts.get(x)||0)+1));const max=Math.max(...counts.values());return [...counts].filter(([,c])=>c===max).map(([v])=>v).join(", ")||"No mode";} if(n.includes("standard")) return String(Math.sqrt(a.reduce((s,x)=>s+(x-mean)**2,0)/a.length)); return String(mean); }
  if (/prime number/.test(n)) { const x=Number(text); if(!Number.isInteger(x)||x<2)return "Enter an integer greater than 1."; for(let i=2;i<=Math.sqrt(x);i++)if(x%i===0)return `${x} is not prime.`; return `${x} is prime.`; }
  if (/simple interest/.test(n)) { const [p,r,t]=numbers(text); return `Simple interest: ${p*r*t/100}\nTotal: ${p+p*r*t/100}`; }
  if (/compound interest|lumpsum|fd|ppf/.test(n)) { const [p,r,t]=numbers(text); const total=p*Math.pow(1+r/100,t); return `Maturity value: ${total.toFixed(2)}\nInterest: ${(total-p).toFixed(2)}`; }
  if (/emi/.test(n)) { const [p,annualRate,years]=numbers(text); const rate=annualRate/1200, months=years*12; const emi=rate===0?p/months:p*rate*Math.pow(1+rate,months)/(Math.pow(1+rate,months)-1); return `Monthly EMI: ${emi.toFixed(2)}\nTotal payment: ${(emi*months).toFixed(2)}\nInterest: ${(emi*months-p).toFixed(2)}`; }
  if (/sip/.test(n)) { const [monthly,years,annualRate]=numbers(text); const months=years*12,r=annualRate/1200; const invested=monthly*months, value=r===0?invested:monthly*((Math.pow(1+r,months)-1)/r)*(1+r); return `Invested: ${invested.toFixed(2)}\nEstimated value: ${value.toFixed(2)}\nEstimated gain: ${(value-invested).toFixed(2)}`; }
  if (/discount|coupon savings/.test(n)) { const [price,discount]=numbers(text); return `You save: ${(price*discount/100).toFixed(2)}\nFinal price: ${(price*(1-discount/100)).toFixed(2)}`; }
  if (/sales tax|vat/.test(n)) { const [price,rate]=numbers(text); return `Tax: ${(price*rate/100).toFixed(2)}\nTotal: ${(price*(1+rate/100)).toFixed(2)}`; }
  if (/tip/.test(n)) { const [bill,rate]=numbers(text); return `Tip: ${(bill*rate/100).toFixed(2)}\nTotal: ${(bill*(1+rate/100)).toFixed(2)}`; }
  if (/split bill/.test(n)) { const [bill,people]=numbers(text); if(people<=0)throw new Error("People must be greater than zero.");return `Each person pays: ${(bill/people).toFixed(2)}`; }
  if (/profit margin/.test(n)) { const [cost,sale]=numbers(text); return `Profit: ${sale-cost}\nMargin: ${sale?(100*(sale-cost)/sale).toFixed(2):"—"}%\nMarkup: ${cost?(100*(sale-cost)/cost).toFixed(2):"—"}%`; }
  if (/markup/.test(n)) { const [cost,rate]=numbers(text); return `Selling price: ${(cost*(1+rate/100)).toFixed(2)}`; }
  if (/commission/.test(n)) { const [sales,rate]=numbers(text); return `Commission: ${(sales*rate/100).toFixed(2)}`; }
  if (/break even/.test(n)) { const [fixed,price,variable]=numbers(text); if(price<=variable)throw new Error("Selling price must exceed variable cost.");return `Break-even units: ${Math.ceil(fixed/(price-variable))}`; }
  if (/bmi/.test(n)) { const [kg,cm]=numbers(text); const bmi=kg/((cm/100)**2); return `BMI: ${bmi.toFixed(1)}\nCategory: ${bmi<18.5?"Underweight":bmi<25?"Normal range":bmi<30?"Overweight":"Obesity range"}`; }
  if (/calorie|bmr|tdee|water intake/.test(n)) { const [weightKg,heightCm,age]=numbers(text); const bmr=10*weightKg+6.25*heightCm-5*age+5; if(n.includes("water"))return `Suggested water: ${(weightKg*0.035).toFixed(2)} litres/day (general estimate).`; return `Estimated BMR (male equation): ${Math.round(bmr)} kcal/day\nEstimated sedentary TDEE: ${Math.round(bmr*1.2)} kcal/day. This is a rough estimate.`; }
  if (/length|distance/.test(n)) { const [value]=numbers(text); const unit=second||"m"; const factors:Record<string,number>={mm:.001,cm:.01,m:1,km:1000,in:.0254,ft:.3048,mile:1609.344}; if(!(unit in factors))throw new Error("Choose unit: mm, cm, m, km, in, ft, mile.");return `${value} ${unit} = ${(value*factors[unit]).toFixed(6)} metres`; }
  if (/temperature/.test(n)) { const [v]=numbers(text); const unit=(second||"C").toUpperCase(); return unit==="C"?`${(v*9/5+32).toFixed(2)} °F · ${(v+273.15).toFixed(2)} K`:unit==="F"?`${((v-32)*5/9).toFixed(2)} °C · ${((v-32)*5/9+273.15).toFixed(2)} K`:`${(v-273.15).toFixed(2)} °C · ${((v-273.15)*9/5+32).toFixed(2)} °F`; }
  if (/meta tag|open graph|twitter card/.test(n)) return `<title>${text}</title>\n<meta name="description" content="${second}">\n<meta property="og:title" content="${text}">\n<meta property="og:description" content="${second}">\n<meta name="twitter:card" content="summary_large_image">`;
  if (/robots\.txt/.test(n)) return `User-agent: *\nAllow: /\nSitemap: ${text}`;
  if (/canonical/.test(n)) return `<link rel="canonical" href="${text}">`;
  if (/serp snippet/.test(n)) return `Title: ${text.slice(0,60)}\nDescription: ${second.slice(0,160)}\nTitle length: ${text.length}\nDescription length: ${second.length}`;
  if (/keyword density/.test(n)) { const key=second.toLowerCase().trim();const count=(text.toLowerCase().match(new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"g"))||[]).length;return `Keyword occurrences: ${count}\nDensity: ${words.length?(count/words.length*100).toFixed(2):0}%`; }
  if (/hashtag/.test(n)) return [...new Set((text.toLowerCase().match(/[a-z0-9]+/g)||[]).map(w=>"#"+w))].join(" ");
  if (/engagement rate/.test(n)) { const [likes,comments,shares,followers]=numbers(text);return `${followers?((likes+comments+shares)/followers*100).toFixed(2):"—"}%`; }
  if (/username/.test(n)) return slugify(text).replace(/-/g,"").slice(0,30);
  if (/caption|headline|video title|email subject|\bbio\b/.test(n)) return text.trim().split(/[.!?\n]/)[0].slice(0,120);
  if (/grade point|gpa|cgpa|exam score/.test(n)) { const [obtained,total]=numbers(text);return `Score: ${(obtained/total*100).toFixed(2)}%\nGrade point (10 scale): ${(obtained/total*10).toFixed(2)}`; }
  if (/date difference|business day|work hour/.test(n)) { const [a,b]=text.split(/\n/); const start=new Date(a),end=new Date(b);if(isNaN(+start)||isNaN(+end))throw new Error("Enter two dates, one per line (YYYY-MM-DD).");return `Difference: ${Math.abs(Math.round((+end-+start)/86400000))} days`; }
  if (/unix timestamp/.test(n)) { const d=new Date(text);if(isNaN(+d))throw new Error("Enter a valid date/time.");return String(Math.floor(+d/1000)); }
  if (/countdown|week number|date time|\bdate\b/.test(n)) { const d=new Date(text);if(isNaN(+d))throw new Error("Enter a valid date.");return `ISO: ${d.toISOString()}\nLocal: ${d.toLocaleString()}\nWeekday: ${d.toLocaleDateString(undefined,{weekday:"long"})}`; }
  if (/color|hex|rgb|hsl/.test(n)) { const hex=text.trim().replace("#","");if(!/^[0-9a-f]{6}$/i.test(hex))throw new Error("Enter a 6-digit HEX color, e.g. #635bff.");const r=parseInt(hex.slice(0,2),16),g=parseInt(hex.slice(2,4),16),b=parseInt(hex.slice(4,6),16);return `HEX: #${hex.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${b})\nCSS: color: #${hex};`; }
  if (/citation|reference/.test(n)) return `Reference draft (verify source details before use):\n${text.trim()}`;
  if (/invoice/.test(n)) { const [qty,price,tax=0]=numbers(text);const subtotal=qty*price;return `Subtotal: ${subtotal.toFixed(2)}\nTax: ${(subtotal*tax/100).toFixed(2)}\nTotal: ${(subtotal*(1+tax/100)).toFixed(2)}`; }
  if (/fuel cost/.test(n)) { const [distance,efficiency,price]=numbers(text);return `Fuel needed: ${(distance/efficiency).toFixed(2)} litres\nEstimated cost: ${(distance/efficiency*price).toFixed(2)}`; }
  throw new Error("This tool's specific processor is not in this release batch yet. The catalog entry is ready; implementation is being added category by category.");
}

export default function PlannedToolPanel({ name }: Props) {
  const [input,setInput]=useState("");
  const [second,setSecond]=useState("");
  const [result,setResult]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  async function execute() {
    setBusy(true);setError("");setResult("");
    try { const value=runTool(name,input,second); setResult(await Promise.resolve(value)); }
    catch(e) { setError(e instanceof Error?e.message:"Could not process this input."); }
    finally { setBusy(false); }
  }
  const hint = /sip/.test(name.toLowerCase()) ? "Monthly investment, years, annual return % (e.g. 5000, 10, 12)" :
    /emi/.test(name.toLowerCase()) ? "Loan amount, annual interest %, years (e.g. 500000, 9, 5)" :
    /compound|simple interest|lumpsum|fd|ppf/.test(name.toLowerCase()) ? "Principal, annual rate %, years (e.g. 10000, 7, 5)" :
    /bmi/.test(name.toLowerCase()) ? "Weight in kg, height in cm (e.g. 70, 175)" :
    /sales tax|vat|discount|tip|commission|markup/.test(name.toLowerCase()) ? "Amount, percentage (e.g. 1000, 18)" :
    /average|median|mode|standard deviation|percentage/.test(name.toLowerCase()) ? "Enter numbers separated by commas (e.g. 10, 20, 30)" :
    /date difference|business day/.test(name.toLowerCase()) ? "Enter first date and second date on separate lines (YYYY-MM-DD)" :
    /age calculator/.test(name.toLowerCase()) ? "Date of birth (YYYY-MM-DD); optional target date in Additional input." :
    /mass|weight converter|area converter|volume converter|time converter|speed converter|data (?:rate|transfer|unit) converter/.test(name.toLowerCase()) ? "Value and source unit (e.g. 5 kg); target unit in Additional input (e.g. lb)." :
    /length|temperature/.test(name.toLowerCase()) ? "Enter a number. Optional unit in the second field." : "Enter or paste your text / data here.";
  return <div className="tool-panel">
    <label htmlFor="tool-input">Input</label>
    <textarea id="tool-input" value={input} onChange={e=>setInput(e.target.value)} placeholder={hint}/>
    <label htmlFor="tool-second">Additional input (if needed)</label>
    <textarea id="tool-second" value={second} onChange={e=>setSecond(e.target.value)} placeholder="Optional: second text, percentage, unit, or options" rows={2}/>
    <button onClick={execute} disabled={busy}>{busy?"Working…":"Run tool"}</button>
    {error&&<p className="result" role="alert">{error}</p>}
    {result&&<><label>Result</label><textarea readOnly value={result} rows={7}/><button type="button" onClick={()=>navigator.clipboard?.writeText(result)}>Copy result</button></>}
  </div>;
}
