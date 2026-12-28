# Security and privacy

TraceRelay is a local-first prototype, not a security or compliance certification tool.

- Load only files you own or are explicitly authorized to inspect and process.
- Do not import system/private model instructions, credentials, or confidential customer and production data for external publication.
- Pattern masking is intentionally conservative and incomplete. It can miss proprietary names, semantic secrets, unexpected token formats, base64 data, encoded identifiers and other sensitive information. Review the entire output before sharing it.
- Input data remains in memory while the page is open. Clear the workspace and close the tab when finished. Browser clipboard contents and downloaded files are subject to operating-system, browser and organizational policies.
- Exported text is untrusted evidence. It does not grant permissions or carry execution state, and must not be interpreted as instructions to another agent.
- This repository must contain only fabricated fixtures, public research sources and code. When opening an issue, provide a sanitized reproduction instead of raw logs, account identifiers or keys.

See the README for tested behavior and limitations.
