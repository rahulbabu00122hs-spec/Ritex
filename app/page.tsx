"use client";

import { useMemo, useState } from "react";
import { toolCatalog } from "../lib/tool-catalog";

type Tool = { name: string; category: string; description: string; slug: string; kind: string; status?: "planned" | "starter" };
const tools: Tool[] = [
  { name: "Age Calculator", category: "Calculators", description: "Calculate your exact age in years, months and days.", slug: "age-calculator", kind: "age" },
  { name: "SIP Calculator", category: "Finance", description: "Estimate returns on your monthly SIP investment.", slug: "sip-calculator", kind: "sip" },
  { name: "EMI Calculator", category: "Finance", description: "Calculate monthly loan payments and total interest.", slug: "emi-calculator", kind: "emi" },
  { name: "Percentage Calculator", category: "Math", description: "Find percentages and percentage changes.", slug: "percentage-calculator", kind: "percentage" },
  { name: "BMI Calculator", category: "Health & Fitness", description: "Calculate body mass index from height and weight.", slug: "bmi-calculator", kind: "bmi" },
  { name: "Word Counter", category: "Text", description: "Count words, characters, sentences and paragraphs.", slug: "word-counter", kind: "words" },
  { name: "Case Converter", category: "Text", description: "Convert text to uppercase, lowercase or title case.", slug: "case-converter", kind: "case" },
  { name: "JSON Formatter", category: "Developer", description: "Format and validate JSON data.", slug: "json-formatter", kind: "json" },
  { name: "Length Converter", category: "Converters", description: "Convert millimeters, centimeters, meters and kilometers.", slug: "length-converter", kind: "length" },
  { name: "Temperature Converter", category: "Converters", description: "Convert Celsius, Fahrenheit and Kelvin.", slug: "temperature-converter", kind: "temperature" },
  { name: "Data Storage Converter", category: "Converters", description: "Convert bytes, KB, MB and GB.", slug: "data-storage-converter", kind: "storage" },
  { name: "Discount Calculator", category: "Shopping", description: "Calculate sale price and savings after discount.", slug: "discount-calculator", kind: "discount" }
];
const plannedTools: Tool[] = toolCatalog.map((tool) => ({ ...tool, kind: "planned", status: "planned" }));
const allTools: Tool[] = [...tools.map((tool) => ({ ...tool, status: "starter" as const })), ...plannedTools];

function ToolPanel({ tool }: { tool: Tool }) {
  const [a, setA] = useState("1000");
  const [b, setB] = useState("12");
  const [c, setC] = useState("12");
  const [result, setResult] = useState("");
  const [txt, setTxt] = useState("");
  if (tool.kind === "planned") return <div className="tool-panel"><p className="result">This tool is in the Ritex catalog and is planned for implementation. It is not available yet.</p></div>;
  const calculate = () => {
    const x = Number(a), y = Number(b), z = Number(c);
    let out = "";
    switch (tool.kind) {
      case "age": { const d = new Date(a); if (isNaN(d.getTime())) { out = "Enter a valid birth date."; break; } let years = new Date().getFullYear() - d.getFullYear(); let months = new Date().getMonth() - d.getMonth(); let days = new Date().getDate() - d.getDate(); if (days < 0) months--; if (months < 0) { years--; months += 12; } out = `${years} years, ${(months + 12) % 12} months`; break; }
      case "sip": { const n = y * 12, r = z / 1200; const fv = r === 0 ? x*n : x * ((Math.pow(1+r,n)-1)/r) * (1+r); out = `Estimated value: ₹${Math.round(fv).toLocaleString("en-IN")} · Invested: ₹${Math.round(x*n).toLocaleString("en-IN")}`; break; }
      case "emi": { const r = z / 1200, n = y * 12; const emi = r === 0 ? x/n : x*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1); out = `Monthly EMI: ₹${Math.round(emi).toLocaleString("en-IN")} · Total: ₹${Math.round(emi*n).toLocaleString("en-IN")}`; break; }
      case "percentage": out = `${(x*y/100).toFixed(2)} (${y}% of ${x})`; break;
      case "bmi": { const bmi = x / Math.pow(y/100, 2); out = `BMI: ${bmi.toFixed(1)}`; break; }
      case "length": out = `${(x * ({ mm: 0.001, cm: 0.01, m: 1, km: 1000 } as Record<string,number>)[c]).toLocaleString()} meters`; break;
      case "temperature": out = c === "F" ? `${(x*9/5+32).toFixed(2)} °F` : c === "K" ? `${(x+273.15).toFixed(2)} K` : `${((x-32)*5/9).toFixed(2)} °C`; break;
      case "storage": out = `${(x * ({ B:1, KB:1024, MB:1048576, GB:1073741824 } as Record<string,number>)[c] / 1048576).toFixed(4)} MB`; break;
      case "discount": out = `Sale price: ₹${(x*(1-y/100)).toFixed(2)} · You save: ₹${(x*y/100).toFixed(2)}`; break;
      default: out = "Use the input below to get your result.";
    }
    setResult(out);
  };
  if (tool.kind === "words") return <div className="tool-panel"><textarea value={txt} onChange={e=>setTxt(e.target.value)} placeholder="Type or paste your text here..." /><p className="result">Words: {txt.trim() ? txt.trim().split(/\s+/).length : 0} · Characters: {txt.length} · Sentences: {txt.trim() ? (txt.match(/[.!?]+/g)||[]).length : 0}</p></div>;
  if (tool.kind === "case") return <div className="tool-panel"><textarea value={txt} onChange={e=>setTxt(e.target.value)} placeholder="Enter text..." /><div className="actions"><button onClick={()=>setTxt(txt.toUpperCase())}>UPPERCASE</button><button onClick={()=>setTxt(txt.toLowerCase())}>lowercase</button><button onClick={()=>setTxt(txt.replace(/\b\w/g,m=>m.toUpperCase()))}>Title Case</button></div></div>;
  if (tool.kind === "json") return <div className="tool-panel"><textarea value={txt} onChange={e=>setTxt(e.target.value)} placeholder='{"hello":"world"}' /><button onClick={()=>{try{setTxt(JSON.stringify(JSON.parse(txt),null,2));setResult("Valid JSON");}catch{setResult("Invalid JSON – please check the syntax.");}}}>Format JSON</button>{result&&<p className="result">{result}</p>}</div>;
  return <div className="tool-panel">
    <label>{tool.kind==="age" ? "Date of birth" : tool.kind==="bmi" ? "Weight (kg)" : tool.kind==="length" ? "Value" : tool.kind==="temperature" ? "Temperature" : tool.kind==="storage" ? "Bytes / units" : "Amount"}</label>
    <input type={tool.kind==="age"?"date":"number"} value={a} onChange={e=>setA(e.target.value)} />
    {["sip","emi"].includes(tool.kind)&&<><label>{tool.kind==="sip"?"Years":"Loan term (years)"}</label><input type="number" value={b} onChange={e=>setB(e.target.value)}/><label>{tool.kind==="sip"?"Expected annual return (%)":"Annual interest rate (%)"}</label><input type="number" value={c} onChange={e=>setC(e.target.value)}/></>}
    {tool.kind==="percentage"&&<><label>Percentage (%)</label><input type="number" value={b} onChange={e=>setB(e.target.value)}/></>}
    {tool.kind==="bmi"&&<><label>Height (cm)</label><input type="number" value={b} onChange={e=>setB(e.target.value)}/></>}
    {["length","temperature","storage"].includes(tool.kind)&&<><label>Unit</label><select value={c} onChange={e=>setC(e.target.value)}>{(tool.kind==="length"?["mm","cm","m","km"]:tool.kind==="temperature"?["C","F","K"]:["B","KB","MB","GB"]).map(v=><option key={v}>{v}</option>)}</select></>}
    {tool.kind==="discount"&&<><label>Discount (%)</label><input type="number" value={b} onChange={e=>setB(e.target.value)}/></>}
    <button onClick={calculate}>Calculate</button>{result&&<p className="result" aria-live="polite">{result}</p>}
  </div>;
}

export default function Home() {
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("All");
  const categories=["All",...Array.from(new Set(allTools.map(t=>t.category)))];
  const filtered=useMemo(()=>allTools.filter(t=>(category==="All"||t.category===category)&&(`${t.name} ${t.description}`.toLowerCase().includes(query.toLowerCase()))),[query,category]);
  const [selected,setSelected]=useState<Tool|null>(null);
  return <main><header className="topbar"><a className="logo" href="/">Ritex<span>.</span></a><span className="tagline">Free tools for everyday work</span></header>
    <section className="hero"><p className="eyebrow">SIMPLE · FAST · FREE</p><h1>Everything you need,<br/><span>all in one place.</span></h1><p>Helpful online calculators, converters and productivity tools — built to make everyday tasks easier.</p><div className="search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search  tools..." aria-label="Search tools"/></div></section>
    <section className="catalog"><div className="section-head"><div><p className="eyebrow">TOOLBOX</p><h2>Explore tools</h2></div><span className="count">{filtered.length} of {allTools.length} tools</span></div>
      <div className="filters">{categories.map(cat=><button className={category===cat?"active":""} key={cat} onClick={()=>setCategory(cat)}>{cat}</button>)}</div>
      {selected&&<div className="workspace"><button className="back" onClick={()=>setSelected(null)}>← All tools</button><h2>{selected.name}</h2><p>{selected.description}</p><ToolPanel tool={selected}/></div>}
      {!selected&&<div className="grid">{filtered.map(tool=><button className="tool-card" key={tool.slug} onClick={()=>setSelected(tool)}><span className="tool-category">{tool.category} · {tool.status === "planned" ? "Planned" : "Starter"}</span><strong>{tool.name}</strong><span>{tool.description}</span><b>Open tool ↗</b></button>)}</div>}
      {filtered.length===0&&<p className="empty">No tools found. Try another search.</p>}
    </section><footer><a className="logo" href="/">Ritex<span>.</span></a><p>Useful tools. Less hassle.</p><small>© {new Date().getFullYear()} Ritex. All rights reserved.</small></footer></main>;
}