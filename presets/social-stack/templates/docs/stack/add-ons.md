# Add-On Profiles

The default starter stays intentionally small. Use add-ons only when the product actually needs the capability.

## Current Add-On Buckets

- `email`: Resend / React Email style transactional or inbound email workflows.
- `scraping`: Apify or similar web/social ingestion workflows.
- `video`: Mux-backed upload, playback, and processing workflows.
- `sms`: Twilio/SMS workflows and message-length handling.
- `vectorSearch`: Turbopuffer or equivalent vector-search serving layer.
- `browserAutomation`: Browserbase/Agentation/browser-session workflows.

## Rule

An add-on should bring three things together:

1. dependency group
2. minimal docs/skill/runbook structure
3. one cheap doctor or smoke check

Do not add provider SDKs to the default app because Social Glass happened to need them.
