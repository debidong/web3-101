# web3-101 Project Rules (`AGENTS.md`)

This repository is a public Web3 backend engineering knowledge base (`docs/`, built with VitePress) and runnable Go lab collection (`labs/`, built with `go-ethereum`). Every agent working in this repository must follow the guidelines below.

## 1. Repository & Engineering Discipline

- **Monorepo layout**:
  - `docs/`: VitePress Markdown articles organized by week (e.g. `docs/w1-ethereum-basics/`).
  - `labs/`: Runnable Go projects corresponding to weekly modules (e.g. `labs/w1-tx-inspector/`).
- **Avoid frontend Yak Shaving**: Keep the default clean VitePress theme and minimal configuration. Do not build custom frontend dashboards, interactive steppers, or decorative CSS experiments unless explicitly requested.
- **No cryptography/EVM math rabbit holes**: Target audience is Go backend / SRE engineers. Do not derive elliptic-curve mathematics, Merkle Patricia Trie proofs, or opcode-by-opcode EVM listings. When touching keys, hashes, or signatures, give a 1–2 sentence plain-language refresher and focus on interfaces, state transitions, protocols, and production failure modes.
- **Never commit secrets**: Never hardcode or commit private keys, mnemonic phrases, `.env` files, or RPC API keys.

## 2. Reader Context & Public Hygiene

- **Zero drafting baggage**: Write every article for an independent reader with no conversation history. Never leave meta-commentary referencing earlier drafts, chat discussions, or cut syllabus items.
- **Public vs. private hygiene**: Never leak private company infrastructure details, internal table names, or proprietary constants. Concrete **public** Web3 entities (e.g. Ethereum mainnet USDT contract `0xdAC17F958D2ee523a2206206994597C13D831ec7`, the 2016 The DAO hard fork, Geth's default 10% replacement price bump, public product distinctions such as Bitget vs. Bitget Wallet) are encouraged as verifiable evidence.

## 3. Opening Flow, Narrative Spine & Forward-Only Dependency

Open each article in four natural beats, in order:

1. **Context & goal**: What the engineering task or operation is and what a reliable outcome looks like.
2. **Core constraint**: What distributed-systems, security, or economic constraint makes the problem hard.
3. **Why naive baselines fail**: Concrete reasons the obvious traditional-backend approach breaks down.
4. **Approach & calm transition**: State the protocol mechanism and transition plainly into the breakdown. Never write self-promotional blurbs (e.g., "5 分钟彻底吃透", "零基础必看").

Maintain **one continuous causal narrative spine** (avoid loose FAQ grab-bags):

- Organize sections sequentially along the natural lifecycle or causal chain (e.g. following a transaction step-by-step from signing to final storage).
- Weave product comparisons, root-cause "why" questions, and production failure modes directly into the exact stage where the reader naturally raises that question, rather than listing all concepts upfront and appending detached Q&A or warning blocks at the end.

Enforce **strict forward-only information dependency** (`只在后文引用前文，绝不在前文预支后文`):

- Never reference a concept, mechanism, or parameter from a later section or later chapter before defining it.
- Never write foreshadowing teasers (e.g., "给后面埋个伏笔", "后续章节会讲到").
- Motivate the problem first, then introduce the field or mechanism that solves it.

## 4. Titles & Section Headings

- **Article titles**: Direct, calm, and timeless (e.g., `以太坊交易如何流转：从钱包到全局状态库`). Avoid clickbait and dated templates.
- **Section headings**: Name only topics or questions the reader can already understand at that point in the text.
- **No spoilers or coined jargon in headings**: Never put unintroduced abbreviations, conclusions, or cute metaphors into headings.

## 5. Voice, Diction & Mandatory Bilingual Glossary

- **Consistent engineering prose with sharp root-cause reasoning**: Maintain a calm, concise engineering-manual spine, paired with direct root-cause analysis and concrete historical incidents. Do not drop sudden internet slang or colloquialisms (`老毛病`, `离谱`, `真刀真枪`) into analytical prose.
- **No buzzwords or hyperbolic adjectives**: Avoid coined metaphors (`最小零件`, `组合拳`, `心智负担`, `王炸`) and inflated modifiers (`非常棘手`, `极其严重`, `完美解决`). State concrete facts, numbers, and attack paths instead.
- **Explicit subjects**: Keep sentence subjects explicit across paragraph transitions (avoid dangling `难处在于……`).
- **No emojis** in documentation articles unless explicitly requested.
- **Mandatory parenthetical English translation on first mention (`所有专业术语第一次出现时必须要有英文括号翻译`)**:
  - Every technical term or acronym appearing for the first time in an article must carry its English full name (and plain-Chinese explanation when helpful) inside parentheses, e.g. `远程过程调用节点（RPC Node，Remote Procedure Call Node）`, `先进先出（FIFO，First-In, First-Out）`, `私钥（Private Key，本地保存的绝密随机数字）`.
  - Do not leave bare acronyms (`KV`, `SSH`, `SLA`, `CEX`, `KMS`, `HSM`, `ETH`, etc.) untranslated on first mention.
- **Rigorous cross-domain analogies only**: Map Web3 concepts onto concrete SRE / backend primitives (API gateway, priority queue, HTTP status code, structured application logs, distributed tracing) — never cute or vague metaphors.

## 6. Formulas & Concrete Minimal Examples

- **Do not force mathematical formalism**: Web3 backend engineering is centered on distributed state machines, network protocols, and failure modes. Do not wrap simple engineering concepts in unnecessary formal math symbols.
- **Proper LaTeX when a formula is genuinely needed**: Use `$...$` / `$$...$$` for actual numerical formulas (e.g., EIP-1559 effective gas price). Never write pseudo-formulas inside `<pre><code>` blocks.
- **Prove counterintuitive behavior with minimal concrete numbers**: Use small, exact examples (e.g., exact byte slices of Calldata, 6-decimal USDT arithmetic, exact Gas fee math, concrete `nonce = 10, 11, 12` gaps) to make non-obvious behavior undeniable.

## 7. Diagrams, Failure Modes, Self-Check & DRY Pass

- **Mermaid flowcharts only for process diagrams (`表示流程的图使用 mermaid flowchart 绘制，不要用 plain text`)**:
  - Always draw process, pipeline, and architecture-flow diagrams with fenced `mermaid` blocks (`flowchart TD` by default so diagrams render at readable 1:1 font size inside narrow VitePress columns; avoid wide multi-node `flowchart LR` that shrinks text down; use `sequenceDiagram` or `stateDiagram-v2` where appropriate). Never use plain-text / ASCII box-and-arrow diagrams for flows.
  - Quote Mermaid node and edge labels containing parentheses, slashes, or special characters (e.g. `A["入口节点（网关）"]`), and avoid HTML tags inside labels.
- **Contextual Failure Modes**: Surface 1–3 concrete production failure modes (and engineering mitigations) right where the underlying mechanism is explained, using VitePress `::: danger` or `::: warning` callouts.
- **Diagnostic 4-option (A/B/C/D) end-of-chapter problem & clean ending**:
  - Close every article with a section titled `思考题` containing 1 realistic engineering problem (written in natural prose, without stiff labels like `场景自检` or `场景：`) and 4 choices (`A`, `B`, `C`, `D`), where the 3 distractors target genuine misconceptions from different sections of the article.
  - Put a crisp per-option breakdown (`A/B/C/D` 逐项解析) inside VitePress collapsible `::: details 参考解析`, then end cleanly with no repetitive summary recap.
- **Mandatory final DRY pass (Don't Repeat Yourself)**:
  - Each slot has one distinct job: flowcharts show topology and stage transitions only; prose unpacks each stage once without repeating diagram captions or adjacent tables.

## 8. Pre-Delivery Checklist (Audit Every Article Before Committing)

1. Does the opening follow the four beats (goal → constraint → why naive baselines fail → calm transition) with zero promotional blurbs?
2. Does the article flow along one continuous causal spine (no detached FAQ grab-bag) with zero forward references and zero spoilers in headings?
3. Are all flow/process diagrams drawn with `mermaid flowchart` (zero plain-text / ASCII flow diagrams)?
4. Does every technical term and acronym have a parenthetical English translation on first mention?
5. Are there zero buzzwords, hyperbolic adjectives, colloquial jumps, emojis, dangling subjectless transitions, or drafting leftovers?
6. Did the article pass a DRY pass and end cleanly with a natural `思考题` (4-option A/B/C/D diagnostic problem + per-option breakdown)?
