// 监听链上事件：WETH 的 Deposit 事件 —— agent 的"眼睛"
// "监听"的本质：循环不断 getLogs 查新区块。这里自己写轮询，看得最清楚。
import { createPublicClient, createWalletClient, http, parseEther, formatEther } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { sepolia } from 'viem/chains'

const RPC = 'https://ethereum-sepolia-rpc.publicnode.com'
const WETH = '0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14'
const abi = [
  { type: 'event', name: 'Deposit', inputs: [
      { indexed: true,  name: 'dst', type: 'address' },
      { indexed: false, name: 'wad', type: 'uint256' } ] },
  { type: 'function', name: 'deposit', stateMutability: 'payable', inputs: [], outputs: [] },
]
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

if (!process.env.PRIVATE_KEY) {
  console.error('❌ 没读到 PRIVATE_KEY。请用：node --env-file=.env monitor.mjs'); process.exit(1)
}
const account = privateKeyToAccount(process.env.PRIVATE_KEY)
const pub = createPublicClient({ chain: sepolia, transport: http(RPC) })
const wallet = createWalletClient({ account, chain: sepolia, transport: http(RPC) })
console.log('盯着钱包:', account.address)

// ① 历史事件（best-effort：免费 RPC 限制大范围历史查询，失败就跳过）
const latest = await pub.getBlockNumber()
try {
  const past = await pub.getContractEvents({
    address: WETH, abi, eventName: 'Deposit', args: { dst: account.address },
    fromBlock: latest - 200n, toBlock: 'latest',
  })
  console.log(`\n历史 Deposit（近 200 块）: ${past.length} 条`)
  for (const l of past) console.log('  -', formatEther(l.args.wad), 'ETH  区块', l.blockNumber)
} catch { console.log('\n（历史查询被免费 RPC 限制，跳过）') }

// ② 实时监听：自己写轮询循环（watch 的本质就是这个）
console.log('\n触发一笔 deposit，然后轮询把它抓出来…')
const startBlock = await pub.getBlockNumber()
const hash = await wallet.writeContract({ address: WETH, abi, functionName: 'deposit', value: parseEther('0.0005') })
console.log('已触发 tx', hash.slice(0, 12) + '…  监听中（每 3 秒查一次新区块）')

let caught = false
for (let i = 0; i < 20 && !caught; i++) {
  await sleep(3000)
  try {
    const logs = await pub.getContractEvents({
      address: WETH, abi, eventName: 'Deposit', args: { dst: account.address },
      fromBlock: startBlock, toBlock: 'latest',
    })
    const hit = logs.find((l) => l.transactionHash.toLowerCase() === hash.toLowerCase())
    if (hit) { console.log('\n👁️  实时捕获 Deposit:', formatEther(hit.args.wad), 'ETH  区块', hit.blockNumber); caught = true }
  } catch {}
  if (!caught) process.stdout.write('.')
}
console.log(caught ? '\n✅ 抓到了自己刚发的事件 —— 链上监控闭环跑通。'
                   : '\n⚠️ 20 次轮询没抓到（RPC 限制或太慢）。')
process.exit(caught ? 0 : 1)
