# TraceRelay

**Pick the evidence, not the entire chat.** TraceRelay is a local-first AI coding session handoff and QA evidence exporter for ChatGPT, Codex, Claude Code and plain-text logs.

[Download the repository](https://github.com/cuiJoyee/trace-relay/archive/refs/heads/main.zip) · [See the sample handoff](examples/synthetic-handoff.md) · [Security notes](SECURITY.md) · [中文说明](#中文)

When a debugging session gets long, the next agent needs more than a polished summary: it needs the original error, the exact result and what remains unverified. TraceRelay helps you select the relevant records and build a human-reviewed Markdown or JSON evidence pack, without uploading the original transcript to another service.

**No account · No build · No model API key · Chinese interface · Early MVP (0.1)**

## Try it in under a minute

1. [Download ZIP](https://github.com/cuiJoyee/trace-relay/archive/refs/heads/main.zip) and extract it, or clone:

   ```sh
   git clone https://github.com/cuiJoyee/trace-relay.git
   cd trace-relay
   ```
2. Open `index.html` directly in a modern browser. No server is required.
3. Click **试用示例** (Try example). Four unique, entirely fabricated records are selected, with a duplicate warning and masked identifiers.
4. Review the exported preview in section 04. Check **我已复核最新预览** (I reviewed the latest preview), then click **下载 Markdown** or **下载 JSON**.

[Read the actual generated sample](examples/synthetic-handoff.md). It includes record IDs, source positions, a duplicate warning, user-entered verified facts and redacted tool output. The four example records were exercised by the included automated test.

## What it does

```mermaid
flowchart LR
    A[User-selected local transcripts or logs] --> B[Parse and report gaps]
    B --> C[Filter and select evidence]
    C --> D[Add verified facts and next steps]
    D --> E[Mask patterns and custom terms]
    E --> F[Human review gate]
    F --> G[Markdown or JSON]
```

| Need | TraceRelay's current capability |
| --- | --- |
| Handoff to another AI coding session | Attach selected user/assistant messages, explicitly selected tool results, goal, facts and next steps. |
| Share a bug reproduction with a teammate | Preserve source and position, include test results or error logs and identify remaining blockers. |
| Review evidence before sharing | Pattern masking for common secrets, email/IP masking, filename hiding and custom words, followed by a manual review gate. |
| Avoid silently combining different chat branches | Parse the active ChatGPT conversation path only; warn instead of guessing when its current node is missing. |
| Spot import problems | Report duplicate, malformed and unsupported structured data rather than pretending the source is complete. |
| Keep control of output | Download Markdown or structured JSON; the tool does not send the result to an AI automatically. |

TraceRelay does **not** infer whether a claim is true, execute transcript instructions, recover missing messages, summarize with a language model, or carry forward tool permissions. User-entered verified facts remain distinct from quoted evidence.

## Supported inputs

| Source | Format / scope |
| --- | --- |
| ChatGPT | Export JSON with conversation `mapping` and valid active `current_node`; selected branch only. |
| Claude Code | JSONL text message and tool result records (best-effort subset). |
| Codex | JSONL response-item messages and tool output records (best-effort subset). |
| Other workflows | Plain text, Markdown, logs or structured role/content JSON. |

Decompress archives before import. Images and binary attachments are not supported. Limits: 10 MB per file and 10,000 visible records per session. Very long records may be truncated with warning. Unknown and malformed structured records produce warnings.

## How private is it?

The static, self-contained HTML includes no remote assets, network API calls or persistent browser storage. Its restrictive Content Security Policy blocks connections. The application keeps input in memory until cleared or reloaded; explicit clipboard copying uses browser permission.

Pattern masking is **not** a guarantee of redaction, data integrity, compliance, or confidentiality. Names, private context and unusual secrets may be missed; legitimate text may be over-masked. Carefully check the export and use only files you are authorized to process. Imported text is untrusted evidence, never permission to run commands or contact others.

See [SECURITY.md](SECURITY.md). The sample uses fabricated records only, not private user history or actual project data.

## Verification

Node.js 18+; no dependencies.

```sh
node verify-dom.js
```

The latest local check passed all four grouped checks:

- Synthetic import, deduplication, masking, evidence search/selection, review gate/reset, downloads.
- ChatGPT active branch integrity; Codex hidden-role exclusion; malformed-line warnings; opt-in tools.
- Missing current branch rejected without guessing.
- Markdown/JSON Blob content, static responsive breakpoint and CSP/no network APIs.

These tests execute the actual inline JavaScript with a simulated DOM. A real Chromium run was attempted but could not launch because its executable was missing in the environment. Real-browser rendering, clipboard permission and OS download integration remain unverified by the automated suite.

## Feedback & current scope

This is a public, early-stage project, not a hosted SaaS or a complete security solution. If you try it, report parser compatibility issues or explain which type of AI handoff causes friction in [GitHub Issues](https://github.com/cuiJoyee/trace-relay/issues). Use only **synthetic or safely redacted** sample data. Useful feedback includes:

- Which export format did you import?
- Which evidence was missing or misclassified?
- Which handoff task is hard with the current Markdown/JSON pack?

No claims are made about paying users, token savings or revenue. The separate [market research](MARKET_RESEARCH.md) discusses publicly observed adjacent demand and validation hypotheses, not confirmed TraceRelay traction.

## 中文

TraceRelay 是本地运行的 AI 会话与测试日志证据交接工具。它不负责替用户总结、验证事实或执行操作，而是让你筛选证据、保留来源与位置、单独填写已验证事实和下一步，进行模式遮罩与人工复核之后，再导出 Markdown / JSON。

**体验方法：** 下载 ZIP → 解压 → 双击 `index.html` → 点击「试用示例」→ 勾选复核 → 导出。

适用于 AI 编程上下文切换、测试复现、故障排查和技术交接。当前为中文界面的早期 MVP；脱敏不能保证完全安全，真实数据必须人工检查后再分享。欢迎通过 Issue 分享使用体验，切勿提交未脱敏生产日志或私有记录。
