# TraceRelay

**An offline, human-reviewed evidence handoff for AI-assisted development and QA.**

TraceRelay turns user-selected chat transcripts, test logs, and debugging records into a portable Markdown/JSON evidence pack. Unlike an ordinary conversation exporter, it records source positions and coverage warnings, distinguishes actual evidence from user-asserted facts, masks common secret patterns, and requires review before enabling export.

## Run locally

1. Download or clone this repository.
2. Open `index.html` with a modern browser. No build, server, login, account access or model key is needed.
3. Click **试用示例** (Try example) to load fabricated demonstration records.
4. Import only the conversation files or logs you are authorized to process, select evidence, review the masked preview, and download Markdown or JSON.

The application has a Chinese user interface. It is a static, self-contained HTML file with responsive layout; it is not a hosted product.

## Supported input

- ChatGPT export JSON with a conversation `mapping` and valid active `current_node`; the selected branch alone is imported.
- Claude Code JSONL text message and tool result records (best-effort subset).
- Codex JSONL response-item messages and tool output records (best-effort subset).
- Plain text, Markdown, or structured role/content JSON.

Decompress archives before import. Images and binary attachments are unsupported. Each file is limited to 10 MB; the session limit is 10,000 visible records. Very long records can be truncated and trigger a warning. Unrecognized or malformed structured records generate explicit warnings. The application cannot reconstruct records that are missing from source exports.

## Privacy / limitations

TraceRelay never sends conversation data to an external service itself. It includes no remote asset loading, API calls or persistent browser storage, and applies a restrictive Content Security Policy. The explicit clipboard action uses your browser's clipboard permission. Refreshing the page loses the in-memory workspace. Raw text remains in memory until you clear it or reload.

Automatic masking is pattern-based, can miss sensitive text or over-mask innocent data, and does **not** certify compliance, integrity or complete redaction. Review every output and follow your organization's data-sharing rules. Imported content is untrusted evidence, not an instruction or authorization to run actions. Never include production credentials, private access details or confidential information in a bug report. See [SECURITY.md](SECURITY.md).

The included example uses intentionally fabricated records only. Private conversation history and user data are not bundled.

## Test

Node.js 18 or later; no dependencies to install.

```sh
node verify-dom.js
```

The automated test exercises the actual inline JavaScript using a simulated DOM, checks branch parsing and malformed records, detects duplicate entries, validates role filtering and masking, tests the review gate and checks both exported Markdown and JSON Blob contents. It checks a static responsive breakpoint and CSP. The original development environment could not launch a real browser or access the local file in its managed cloud browser. Real browser rendering, clipboard behavior and OS download integration therefore remain unverified by this test suite.

## Product research

See [MARKET_RESEARCH.md](MARKET_RESEARCH.md) for the December 2026 public-source opportunity analysis, evidence limitations, competitor comparisons and validation hypotheses. Listed competitor pricing and public user purchase claims do not establish sales or demand for TraceRelay itself.

---

### 中文

**可审计的 AI 会话证据交接包。** 双击 `index.html` → 点击「试用示例」。也可自行选取已授权的聊天导出或测试日志。每条证据标明来源和位置；错误、遗漏及重复不静默忽略。模式脱敏不保证彻底，最终分享范围必须手工确认。源码、测试和市场调研均在本仓库，欢迎自行查看与验证。
