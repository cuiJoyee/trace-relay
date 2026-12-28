# TraceRelay｜独立开发机会 · 市场实证与 MVP 交付

**观察窗口：2026-11-29 至 2026-12-28（含首尾，共 30 日）**  
**结论：做一个「面向技术交接的、可审计的 AI 会话证据包」，不做普通聊天导出器。**

有相邻付费需求的真实信号；切口较窄，适合独立开发者快速验证。不过，没有任何公开资料能证明全市场竞争小或本产品一定卖得出去。以下将真实抱怨、购买自述、产品定价与我的商业推断分开。

## 1. 研究方法和筛选

搜索 Reddit、GitHub、Hacker News、X：关键词组合包括 agent session / export / transcript / context handoff / redact / bug report / token / paid / issue / workaround，优先看 30 日内真实使用者发帖、GitHub 缺陷复现及有日期的讨论；再以公开定价和用户评价核对需求。不是全量 API 抓取，也没有对曝光量、销量、市场容量做不具依据的估计。

三个候选方向：

| 方向 | 本轮信号 | 不选 / 选择 |
|---|---|---|
| AI 对话导出、归档 | GitHub 功能请求和真实购买自述集中在多平台检索、批量下载、找回长聊天 | 通用功能有大量低价或免费扩展，不正面竞争 |
| AI 用量及反馈费用分析 | HN、X 对反馈草稿消耗额度有争议；Reddit 用户做 usage recap 时出现重复计数 | 提供商不同统计口径，日志并不等于精确账单；需要不断追踪平台格式 |
| **技术交接证据包** | 导出不完整、分支遗漏、工具记录混入聊天、交接反复解释、外发日志泄密同时出现 | **选中。** 以主动导入、来源定位、选择和脱敏复核、明确哪些没有验证的合成工作流切入 QA / 小型开发团队 / 顾问，而不是通用「自动记忆」 |

## 2. 近 30 天需求证据（可点击原始页面）

### GitHub：具体可复现问题

| 时间 | 来源 | 使用者的真实问题 | 对 MVP 的启发 |
|---|---|---|---|
| 12-10 | [Codex #66759](https://github.com/openai/codex/issues/66759) | Plus 用户的 Windows 桌面导出反复要求重新认证，网页导出正常 | 读取已获得的用户文件，避免绑定登录态 |
| 12-12 | [Codex #67443](https://github.com/openai/codex/issues/67443) | Plus 用户需要选择单个对话并在 ChatGPT、Work、Codex 之间携带上下文，手工转移费时 | 逐条选择及可重复使用的 Markdown/JSON |
| 12-13 | [Codex #67580](https://github.com/openai/codex/issues/67580) | 报告提出 TUI 导出在检测到分页历史不完整时仍返回成功；可能产生看似完整的备份 | 明示解析错误、取样范围和遗漏，不宣称恢复完整会话 |
| 12-18 | [Codex #69055](https://github.com/openai/codex/issues/69055) | 复制 rollout 文件后，缺少继承的分页历史，即使 resume/export 也不完整 | 分支链校验；缺少 current_node 时不擅自选分支 |
| 12-15 | [Hermes Agent #170264](https://github.com/NousResearch/hermes-agent/issues/170264) | Windows 客户端经 SSH 导出时将本地保存路径当作 Linux 文件名，最终超时 | 简单文件入口和下载，不依赖跨端代理 |
| 12-28 | [Codex #71286](https://github.com/openai/codex/issues/71286) | 原云工作区不可访问，用户要求恢复现有环境或完整导出文件 | 保留离线证据，但不能把文本工具当作云环境恢复方案 |

这些是问题报告和功能需求，**未独立复现各厂商缺陷**。不能据此认定厂商当前所有版本都受影响。

### Reddit：用户实际工作方式

- [How do you manage related coding activities?](https://www.reddit.com/r/ClaudeCode/comments/1yei24r/how_do_you_manage_related_coding_activities/)（12-06 至 12-07 的讨论）：有人指出桌面端设计对话无法直接被 CLI 读取；需要用文档中转。另一位用户描述压缩和遗忘指令的问题，期望状态存在于 agent 之外。这显示交接是一项反复发生的工作。
- [Claude Wrapped](https://www.reddit.com/r/ClaudeAI/comments/1yt42c8/claude_wrapped_i_used_my_own_data_export_to_find/)（12-25 前后）：评论指出 Claude Code JSONL 的 tool_result 可能位于 user 消息中，一个 assistant ID 可能出现多个内容块，不能把所有行简单当成用户消息或独立回答；发帖者承认自己的统计曾误算工具结果。这支持区分角色、默认排除工具、按来源及文本去重。
- [Ever started a useful conversation in Claude and wished you could continue it in ChatGPT?](https://www.reddit.com/r/ChatGPT/comments/1yeuegj/ever_started_a_useful_conversation_in_claude_and/)（12 月，页面为近三周）：作者已因跨平台重复拷贝问题开发免费开源工具 ACE。既验证需求，又说明直接做普通导出器太拥挤。
- [Not being able to see old Claude Code chats after sub runs out](https://www.reddit.com/r/ClaudeCode/comments/1yli6hp/not_being_able_to_see_old_claude_code_chats_after/)（近一周）：用户讨厌停订后访问会话的困难，评论者建议提前导出和使用本地记录。是用户自述，不足以概括所有平台保留政策。

### Hacker News 与 X：费用、保密和可信证据

- [HN: Claude now burns your own tokens preparing bug reports for Anthropic](https://news.ycombinator.com/item?id=50788769)（12-06；页面曾显示 602 分、165 评论）：投稿引向 X 原帖（见该 HN 投稿的来源链接）。讨论中有人报告未主动要求就出现反馈草稿，有人表示自己近 400 次会话并未触发。对费用和隐私的争议真实存在，但说法并不一致。
- **X 检索限制：** 原帖被网页工具拒绝读取，不能冒充逐条阅读 X 评论。由 [DEV 社区 12 月报道](https://dev.to/jimclydegm/developer-alleges-claude-code-spends-tokens-on-feedback-131g) 及 [HN 原帖链接](https://news.ycombinator.com/item?id=50788769) 双重核对日期及投诉内容，但未能独立核实 X 的后续评论。X 数据作为**间接佐证**，且与 HN 来源相互重叠，不计两个独立客户。反馈草稿是否真实计费、是否默认上传全文不能仅靠帖子证明；查看 [Claude Code 工具文档](https://code.claude.com/docs/en/tools-reference#sendfeedback)。
- [HN: Upload your agent logs to accelerate open-source LLM research](https://news.ycombinator.com/item?id=50996047)（近一周）：多位评论者警告 agent 日志可能有凭据，作者也讨论了脱敏可靠性。用户需要人工审核，而非默认全量外发。
- [HN: Redact secrets from logs and shell output before agents read them](https://news.ycombinator.com/item?id=50996353)（近一周）：已有开源开发者尝试做更强的日志遮罩，意味着纯 regex 脱敏不是壁垒。TraceRelay 把遮罩置于「选择证据、说明验证边界、审阅交接」工作流中。

## 3. 付费需求与竞争：该说什么，不该说什么

**真实购买信号（非价格表）：** 第三方 Chrome Web Store 评价镜像 [AI Toolbox · 2026-12-07 评论](https://extpose.com/ext/jlalnhjkfiogoeonamcnngdndjbneina) 中，评论者自述立即购买了 lifetime 全平台权限，特别重视 Gemini/Claude/ChatGPT 配额监控、选择性批量导出和跨平台查找对话。12-14 另一位评论者描述跨平台整理和全文检索的价值。该评价镜像有明确日期，但无法独立确认订单交易，也不能证明客户会为 TraceRelay 付费。更不能把 40,000 安装量当成销量。

**直接付费定价（卖方报价，不是销量）**

| 已有替代品 | 公开信息 | 本产品定位差异 |
|---|---|---|
| [Tacko AI Chat Handoff](https://tacko.io/handoff) | $6.99 一次性；在 ChatGPT 和 Claude 间搬运上下文、预览编辑；有免费额度 | 直接近竞品。TraceRelay 从本地导出的文件和运行日志构建证据包，不操作登录态或打开新对话 |
| [TalkPorter](https://chromewebstore.google.com/detail/talkporter-export-ai-chat/kdphdgienpmpbhhgigjbokicjalgpdjg) | $9 一次性 Pro；支持选择消息、ZIP 等 | 避开普通聊天导出，突出 QA 证据、解析异常、用户确认事实与工具结果 |
| [AI Toolbox](https://www.ai-toolbox.co/chatgpt-toolbox) | 大型多平台归档／搜索／提示词工具，有付费版 | 不去做全功能组织器，也不争夺整个日常聊天归档场景 |
| [SessionFS](https://sessionfs.dev/pricing/) | 免费本地采集、恢复、检索；付费面向同步、团队和治理等 | 只做一个不安装、不接账号、不部署、不依赖模型的受控流程 |
| [Skillsync](https://news.ycombinator.com/item?id=49743049) | Agent session 迁移，较完整的本地上下文与技能系统，原始发布不在本轮窗口 | 很强的替代品；不承诺恢复会话或携带权限 |
| [PromptFence](https://www.tensorjetai.com/promptfence/pricing) | 免费本地模式；团队合规套餐 $79/月 | 说明安全边界存在团队预算，但价格与需求属于相邻领域，非 TraceRelay 的可获得市场 |

**为什么是相对小的切口，而非「竞争少」的事实？** 通用聊天导出、上下文迁移和脱敏已有很多竞品；这次没有测得准确竞争数量。我选择其中更窄的 *技术证据交接* 层：不用插件、没有账号，只接用户选择的文本格式，将解析置信边界、选择范围、字段遮罩和手工复核放在同一份可读产物中。它仍需竞争验证，并非蓝海保证。

**假设的付费者：** 需要定期让 AI/同事复核调试过程的独立程序员、承接多个客户项目的开发者、测试小组。个人产品价格建议试验一次性 $19 或团队离线模板 $49/年（仅假设，未收费、未发布、无客户联系）。如果 5 个有代表性的团队样本中没有至少 2 个明确愿意购买，或全部满足于现有免费方案，停止扩大功能。不能用预估时间收益伪装已实现 ROI：可在真实任务中记录原流程分钟数、MVP 分钟数、遗漏条目及手工纠错次数，再决定产品价值。

## 4. 成品：index.html（MVP 0.1）

双击本地 HTML，用 Chrome、Edge 或支持 JavaScript 的现代浏览器打开。点击「试用示例」即可看到完整示范。

- 主动导入 ChatGPT conversations.json 的当前分支、Claude Code JSONL、Codex JSONL、结构化 JSON、纯文本 / Markdown。
- 默认过滤系统/developer、内部思考、侧链记录、非文本块；工具结果明确单独选择。
- 每条记录保留来源编号、源文件位置、角色、文本，有时间戳则保留；缺失分支、解析错误、截断和重复会产生警告。
- 支持文本筛选、主动选择、用户填写“已验证事实”和“阻塞/下一步”。这是人工断言，不用 AI 将猜测包装为事实。
- 本地模式遮罩常见 API 密钥、Bearer/Basic、JWT、凭据赋值、私钥块、邮箱、IPv4 及自定义敏感词。重复值用相同占位符；不输出原值映射，默认隐藏文件名。
- 可预览 Markdown 和下载 Markdown/JSON，在最新预览经手动确认后才开放下载；任何编辑/选择改变会撤销确认。
- 不调用模型，没有外部 API 或网络请求代码，不写浏览器持久存储，刷新丢失会话。无需账号、API key、订阅、安装或构建命令。

### 边界与测试记录

尚不支持 ZIP 直接导入（先解压）、图片和附件、所有第三方私有日志结构；每份文件 10 MB，记录总上限 10,000，单条文本超长会截断并警告。没有 token 精确统计、文件签名、自动恢复分页历史、保证全面脱敏或实测合规认证。对于不支持的格式宁可警告、不擅自调用模型或网络。所有分享前都应确认组织授权以及原始日志中无法由规则识别的语义秘密；不能把脱敏占位符当作安全保证。

本轮执行了自带的 Node.js 模拟 DOM 验证（node verify-dom.js），全部通过：
1. 示例 4 条去重后可选证据；内部思考和侧链不进交接包。
2. 遮罩 IP、API token、邮箱和自定义词；最新预览必须先人工确认；变更后撤销确认。
3. 模拟点击下载后，核验实际生成的 Markdown/JSON Blob 内容、选择条数和文件名隐藏状态。
4. ChatGPT 只取当前分支；无效分支不擅自选择；Codex 隐藏角色与重复 event_msg 被跳过；坏 JSONL 行明确告警；工具结果显式选择才加入。
5. 搜索、选择、取消选择；静态检验 CSP 禁止网络连接，未使用 fetch、XMLHttpRequest、WebSocket 或远端 script。

尝试运行 Chromium 真实浏览器时，云环境没有浏览器二进制文件；云浏览器又拒绝本地 file:// 路径。故**未完成真实浏览器视觉检查、下载路径和剪贴板端到端测试**。提供的是实际可运行的独立 HTML 源码，而不是上线的网站；响应式 CSS 已写入但没有声称实测手机。若需要更改，全部 HTML/CSS/JS 在单个文件内，可离线继续开发。
