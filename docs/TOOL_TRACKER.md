# Ritex Tool Tracker

Last updated: 2026-11-29

## Verified counts
| Status | Count |
|---|---:|
| Planned | 0 (full 1,000-item inventory not yet completed) |
| Building | 0 |
| Implemented, unverified | 12 starter UI entries; 8 calculator/conversion core functions |
| Testing | 8 automated test cases authored; CI execution pending |
| Working (verified) | 0 |
| Blocked | 0 |

**Important:** No end-user tool is certified Working yet. The calculator core functions are implemented in a reusable module, but the current UI has not yet been migrated to use that module and deployed behavior has not been verified.

## Batch ledger
| Batch | Scope | Implemented | Working | Gate result |
|---|---|---:|---:|---|
| B00 | Initial app shell and 12 starter tools | 12 UI entries | 0 | Functional and deployed smoke tests pending |
| F01 | Technical SEO foundation and CI workflow | Platform foundation | 0 | Committed; deployment/CI checks pending |
| C01 | Calculator/conversion core logic and automated test cases | 8 core functions; 8 test cases | 0 | CI execution and UI integration pending |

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

## Next acceptance gates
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
