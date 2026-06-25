// 调合约函数（writeContract）：把 0.001 ETH 包装成 WETH —— 调 WETH.deposit()
// 比 send-eth 进一档：上次是纯转 ETH(sendTransaction)，这次是【调合约的函数】。
import { createWalletClient, createPublicClient, http, parseEther, formatEther } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { sepolia } from 'viem/chains'

const RPC = 'https://ethereum-sepolia-rpc.publicnode.com'
const WETH = '0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14'  // Sepolia 上的 Wrapped Ether

// 只列我们要用的：deposit(写、payable，调用时附带 ETH)、balanceOf(读)
const abi = [
  { type: 'function', name: 'deposit',   stateMutability: 'payable', inputs: [], outputs: [] },
  { type: 'function', name: 'balanceOf', stateMutability: 'view', inputs: [{ type: 'address' }], outputs: [{ type: 'uint256' }] },
]

if (!process.env.PRIVATE_KEY) {
  console.error('❌ 没读到 PRIVATE_KEY。请用：node --env-file=.env wrap-eth.mjs')
  process.exit(1)
}

const account = privateKeyToAccount(process.env.PRIVATE_KEY)
const wallet = createWalletClient({ account, chain: sepolia, transport: http(RPC) })
const pub = createPublicClient({ chain: sepolia, transport: http(RPC) })
console.log('钱包:', account.address)

const before = await pub.readContract({ address: WETH, abi, functionName: 'balanceOf', args: [account.address] })
console.log('包装前 WETH:', formatEther(before))

// ★ 关键新动作：writeContract 调 deposit()。因为 deposit 是 payable，
//   用 value 随调用附带 0.001 ETH —— 这笔 ETH 进合约，合约给你记 0.001 WETH。
console.log('调 WETH.deposit()，存入 0.001 ETH …')
const hash = await wallet.writeContract({ address: WETH, abi, functionName: 'deposit', value: parseEther('0.001') })
console.log('已广播 hash:', hash)

const receipt = await pub.waitForTransactionReceipt({ hash })
console.log('已上链 ✅ 状态:', receipt.status)

const after = await pub.readContract({ address: WETH, abi, functionName: 'balanceOf', args: [account.address] })
console.log('包装后 WETH:', formatEther(after), '(应 +0.001)')
