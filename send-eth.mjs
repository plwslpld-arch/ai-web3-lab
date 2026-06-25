// 用代码签名发一笔交易：从测试钱包转 0.001 ETH 回 lapland
// 不碰 MetaMask、不弹窗。私钥从 .env 读，绝不硬编码、绝不打印。
import { createWalletClient, createPublicClient, http, parseEther, formatEther } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { sepolia } from 'viem/chains'

const RPC = 'https://ethereum-sepolia-rpc.publicnode.com'
const lapland = '0x2633a621a2e52f830d85abc7b1c78f69f013095d'

// 安全闸：没读到私钥就别往下跑（提醒用 --env-file 注入，而不是硬编码）
if (!process.env.PRIVATE_KEY) {
  console.error('❌ 没读到 PRIVATE_KEY。请用：node --env-file=.env send-eth.mjs')
  process.exit(1)
}

// ① 用私钥造出"账户"对象。私钥来自 .env（由 node --env-file 注入到 process.env），
//    脚本里从不出现明文，也不会被打印。account 里含地址 + 签名能力。
const account = privateKeyToAccount(process.env.PRIVATE_KEY)
console.log('发送方（测试钱包）:', account.address)

// ② 两个客户端：
//    walletClient = 能签名、能发交易（带 account）
//    publicClient = 只读，用来等回执 / 查余额
const wallet = createWalletClient({ account, chain: sepolia, transport: http(RPC) })
const pub = createPublicClient({ chain: sepolia, transport: http(RPC) })

// ③ 发交易：转 0.001 ETH 回 lapland。
//    这一行内部 = 自动取 nonce/gas → 用私钥在【本地】签名 → 把签好的交易广播给 RPC。
//    私钥不出本机，链上只看到签名结果。
console.log('正在发送 0.001 ETH → lapland …')
const hash = await wallet.sendTransaction({ to: lapland, value: parseEther('0.001') })
console.log('交易已广播，hash:', hash)

// ④ 等矿工打包，拿回执（status: success / reverted）
const receipt = await pub.waitForTransactionReceipt({ hash })
console.log('已上链 ✅  区块:', receipt.blockNumber, ' 状态:', receipt.status)

// ⑤ 读一下发送后测试钱包还剩多少
const bal = await pub.getBalance({ address: account.address })
console.log('测试钱包现余额:', formatEther(bal), 'ETH')
