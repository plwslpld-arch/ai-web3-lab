# ai-web3-lab

> 从"会用链的普通玩家"转向 **AI agent × 链上（DeFAI）建设者**的公开训练场。代码、笔记、踩的坑都在这。
>
> *Building toward autonomous AI agents that act on-chain. Learning in public.*

## 这是什么

不是教程仓库，是我自己的训练场。按一条六支柱路线图走，每个阶段做一个**能跑的真东西** + 写一篇"到底搞懂了什么"。终点是站到 AI agent 自主上链这个交叉点上。

## 路线图（现在到哪了）

- [x] **阶段 0 起步**：环境（Node / Python / Foundry）、第一段代码读链、建这个 repo
- [ ] **阶段 1 链上编程地基**：代码读写合约、签名发交易、监听事件、起步多链 ← *现在*
- [ ] 阶段 2 合约 & 安全：Foundry 测试 / 部署、亲手复现经典漏洞（重入等）
- [ ] 阶段 3 DeFi 机制 + 底层：AMM / 借贷清算 / 稳定币 / MEV、EVM / L2
- [ ] 阶段 4 AI agent 工程：harness / tool use / eval / guardrail
- [ ] 阶段 5 焊合：自主链上 agent（读行情 → LLM 决策 → 签名发交易）
- [ ] 阶段 6 前沿方向库：盈利策略 agent / 安全可信 agent

## 现在能跑什么

| 文件 | 干什么 |
|---|---|
| [`read-mynft.mjs`](./read-mynft.mjs) | 用 viem 从 Sepolia 读我自己部署的 ERC-721（`name` / `balanceOf`），纯读取、不签名 |
| [`notes/01-读一个合约.md`](./notes/01-读一个合约.md) | 这段代码背后的机制：三件套、ABI 到底是什么、为什么读链不花钱 |

## 跑起来

```bash
npm install
node read-mynft.mjs
```

输出：

```
合约名 name()        = My First NFT
lapland 持有数量      = 1 个
```

## 记录

- **2026-06**：阶段 0 通关 —— 环境搭通、第一段读链代码跑通、repo 开张。
