# Ritex Tool Tracker

Last updated: 2026-11-29

## Verified counts
| Status | Count |
|---|---:|
| Planned | 0 (full 1,000-item inventory not yet completed) |
| Building | 0 |
| Implemented, unverified | 12 starter entries |
| Testing | 0 |
| Working (verified) | 0 |
| Blocked | 0 |

**Important:** The 12 starter cards are only a starter catalog. They are not certified as working. Some need input defaults/validation and calculation edge-case tests before they can pass.

## Batch ledger
| Batch | Scope | Implemented | Working | Gate result |
|---|---|---:|---:|---|
| B00 | Initial app shell and 12 starter tools | 12 | 0 | Pending functional and deployed smoke tests |
| F01 | Technical SEO foundation and CI workflow | 0 tools | 0 | Files committed; automated run/build result pending |

## Platform foundation completed
- GitHub Actions workflow added for TypeScript checking and production build.
- CI workflow adjusted to install dependencies without requiring a lockfile.
- Next.js robots.txt and XML sitemap routes are present.
- SEO release checklist added. Sitemap currently includes the homepage only because dedicated tool routes are not yet implemented.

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
