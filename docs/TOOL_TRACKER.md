# Ritex Tool Tracker

Last updated: 2026-11-29

## Verified counts
| Status | Count |
|---|---:|
| Planned | 988 catalog entries (not implemented yet) |
| Building | 0 |
| Implemented, unverified | 12 starter UI entries; 8 core functions; 7 extended calculator/conversion functions |
| Testing | 8/8 core-logic tests passed in an earlier local run; 7 new extended-engine tests added but not yet executed; CI, TypeScript, production build and browser checks pending |
| Working (verified) | 0 |
| Blocked | 0 |

**Important:** The catalog contains exactly 1,000 entries across 20 categories: 12 existing starter entries and 988 catalog entries. A first reusable browser-side processor is now connected for common text, developer, security, math, finance, health, unit, SEO, color, date/time, education, business and shopping operations. These are implementation claims only; no end-user tool is certified Working until the full app build, browser behavior and deployment checks pass. A local run of the 8 core-logic tests passed; this does not certify the 1,000 catalog tools. Image/PDF processing and many specialist operations still need dedicated implementations.

## Batch ledger
| Batch | Scope | Implemented | Working | Gate result |
|---|---|---:|---:|---|
| B00 | Initial app shell and 12 starter tools | 12 UI entries | 0 | Functional and deployed smoke tests pending |\n| CAT01 | 1,000-entry categorized catalog | 988 catalog entries added across 20 categories; 12 starter entries retained | 0 newly verified | Catalog UI committed; build/deployment check pending |\n| R01 | Shared browser-side tool processor | Common processors connected for text, developer, security, math, finance, health, unit, SEO, color, date/time, education, business and shopping names | 0 | Code committed; automated/browser/deployment verification pending |
| F01 | Technical SEO foundation and CI workflow | Platform foundation | 0 | Committed; deployment/CI checks pending |
| C01 | Calculator/conversion core logic and automated test cases | 8 core functions; 8 test cases | 0 | 8/8 tests passed in local Node.js run; CI/typecheck/build/UI/deployment verification pending |
| C02 | Extended unit conversions, date difference, age-on-date, percentage change and compound interest | 7 extended functions; 7 new tests; age/date/percentage/unit processors wired into UI | 0 | Tests added but not executed; CI/typecheck/build/browser/deployment verification pending |

## Platform foundation completed
- GitHub Actions workflow added for unit tests, TypeScript checking and production build.
- CI installs dependencies without requiring a lockfile.
- Next.js robots.txt and XML sitemap routes are present.
- SEO release checklist added. Sitemap currently includes the homepage only because dedicated tool routes are not yet implemented.

## Core logic added
- SIP future-value estimate (monthly contributions)
- EMI calculation (including zero-interest loans)
- Age calculation (years, months, days)
- BMI calculation
- Length conversion (metric and common imperial units)
- Temperature conversion (Celsius, Fahrenheit, Kelvin)
- Binary storage conversion (B, KB, MB, GB, TB)
- Discount and savings calculation

## Catalog categories\n- Calculators, Finance, Math, Health & Fitness, Unit Converters\n- Image Tools, PDF Tools, Text Tools, Developer Tools, SEO Tools\n- Color Tools, Date & Time Tools, Data Tools, File Tools, Education Tools\n- Business Tools, Writing Tools, Social Media Tools, Security Tools, Shopping Tools\n\n## Current implementation batch\n- Added a reusable interactive panel for many common catalog operations, including text analysis/cleanup, JSON formatting, URL/Base64 encoding, password tools, UUID/SHA-256, percentage/statistics, SIP/EMI/interest, discount/tax/tip, BMI, date helpers, SEO snippets, color HEX/RGB, and selected business/social calculations.\n- Unsupported specialist tools explicitly report that their processor is not implemented yet; they are not presented as successful.\n- Browser file processing (image/PDF), advanced developer formats, and specialist category tools remain separate implementation batches.\n\n## Next acceptance gates
1. Run CI and fix any failing test, typecheck or build.
2. Connect the UI to the tested core functions and add accessible input validation.
3. Add dedicated tool routes and per-tool metadata/canonical URLs.
4. Verify each tool on preview deployment, mobile and desktop before marking Working.

## Per-tool record template
For each tool, record:
- ID and route:
- Category:
- Input/output contract:
- Known-answer test cases:
- Edge cases:
- Automated test result:
- Mobile/desktop check:
- SEO/canonical/sitemap check:
- Preview deployment smoke test:
- Status and evidence:

Do not mark a tool Working without recorded evidence for every applicable check.
