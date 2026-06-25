# ai-web3-lab

我的 **AI × Web3** 学习 & 建设实验室 —— 公开记录（build in public）从"链上玩家"走向 **AI agent × 链上（DeFAI / agentic crypto）前沿建设者** 的过程。

按"六支柱路线图"逐柱打深、项目驱动：每阶段产出一个能跑的真东西 + 一篇记录。

## 现在有什么

| 文件 | 干啥 |
|---|---|
| [`read-mynft.mjs`](./read-mynft.mjs) | 用 **viem** 从 Sepolia 真链读取我自己部署的 ERC-721（`name()` / `balanceOf()`）—— 纯读取，不签名、不花 gas |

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

## 进度

- **阶段 0 · 起步校准**：环境搭通（Node/Python/Foundry）、第一段代码读链 ✅
- 阶段 1（柱1 链上编程地基）→ 进行中

---
*第一块砖 · 2026-06*
