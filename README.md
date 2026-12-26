# web3-101

一位 **Go 后端 / SRE（Site Reliability Engineering，站点可靠性工程）** 工程师从第一性原理出发、系统学习以太坊底层与 Web3 后端工程的公开知识库与实战代码仓库。

- **在线官网**：`https://debidong.github.io/web3-101/`（部署至 GitHub Pages 后访问）
- **项目与写作规范**：见 [AGENTS.md](./AGENTS.md)

## 仓库结构（Monorepo，单仓库管理）

```text
web3-101/
├── docs/                        # VitePress 静态文档站（每周学习笔记）
│   ├── .vitepress/config.mts    # 官网导航与侧边栏配置
│   ├── index.md                 # 官网首页
│   └── w1-ethereum-basics/      # W1：以太坊账户模型与交易生命周期
├── labs/                        # 每周可运行的 Go 实战实验代码
│   └── README.md
├── .github/workflows/deploy.yml # GitHub Actions 自动构建并发布官网
├── AGENTS.md                    # Antigravity 项目规则与写作风格准则
└── package.json                 # 极简文档站依赖（仅 VitePress）
```

## 学习路线图（9 Weeks）

- [ ] **W1**：以太坊账户模型与交易生命周期（概念已完成，实战 `w1-tx-inspector` 筹备中）
- [ ] **W2**：共识机制、Reorg（链重组）与高可用扫链监听服务
- [ ] **W3–W9**：智能合约交互、事件索引器、安全风控与生产架构实战

## 本地预览官网

```bash
npm install
npm run docs:dev
```
