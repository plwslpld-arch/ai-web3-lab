// 多链：同一套 viem 代码，换链配置就跑不同的链。
// EVM 链都说同一套 JSON-RPC + 同一种地址格式 → 代码跟链无关，只换 chain + rpc。
import { createPublicClient, http, formatEther } from 'viem'
import { sepolia, baseSepolia } from 'viem/chains'

// 同一个钱包地址，在每条 EVM 链上都是这个（同一私钥 → 同一地址）
const DEV = '0x9FbC31fa226372AFF1C563c756966Be4018060Dc'

// 一个跟链无关的函数：喂进 chain + rpc，读 chainId / 最新区块 / 余额
async function peek(chain, rpc) {
  const client = createPublicClient({ chain, transport: http(rpc) })
  const [id, block, bal] = await Promise.all([
    client.getChainId(),
    client.getBlockNumber(),
    client.getBalance({ address: DEV }),
  ])
  console.log(`${chain.name.padEnd(16)} chainId=${String(id).padEnd(9)} 区块=${String(block).padEnd(11)} 余额=${formatEther(bal)} ETH`)
}

// 同一个函数，喂两条不同的链 —— 这就是"多链"
await peek(sepolia,     'https://ethereum-sepolia-rpc.publicnode.com')
await peek(baseSepolia, 'https://base-sepolia-rpc.publicnode.com')
