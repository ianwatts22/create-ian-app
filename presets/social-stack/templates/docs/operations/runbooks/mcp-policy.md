# MCP Policy

## Defaults

- MCP config templates are secret-free.
- Read tools are preferred by default.
- Write tools require explicit approval and narrow scope.
- Production MCP endpoints should not be generated into new projects by default.

## Server Checklist

For each MCP server, record:

- owner
- auth mode
- read tools
- write tools
- approval posture
- production data exposure risk
- setup/doctor command

## Red Flags

- bearer tokens committed to repo files
- write tools with ambient approval
- production PII tools enabled in a starter
- one MCP server mixing unrelated domains without tool-level approval controls
