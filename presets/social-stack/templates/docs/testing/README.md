# Testing

This project uses layered validation:

- `pnpm check`: lint, repo guardrails, codegen, and typecheck
- `pnpm test`: unit tests
- `pnpm test:e2e`: Playwright tests

Add narrow, deterministic test scripts for product-critical flows. Use browser
automation for interaction bugs and screenshots.
