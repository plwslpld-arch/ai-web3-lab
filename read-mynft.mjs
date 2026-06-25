// 读你的 MyNFT 合约：name() 和 balanceOf(你的地址)
// 纯读取 —— 不签名、不花 gas，只是"打电话问一句"
import { createPublicClient, http } from 'viem'
import { sepolia } from 'viem/chains'

// ③ RPC 电话线：连到 Sepolia 测试网（publicClient = 只读客户端）
const client = createPublicClient({
  chain: sepolia,
  transport: http('https://ethereum-sepolia-rpc.publicnode.com'),
})

// ① 合约地址：你的 MyNFT（我们从链上挖出来的完整地址）
const MyNFT = '0xa87b31edf67c745625006737a32fdc04088420e7'

// ② ABI：合约的"按钮说明书" —— 只列我们要按的两个按钮即可，不用写全合约
const abi = [
  { type: 'function', name: 'name',      stateMutability: 'view', inputs: [], outputs: [{ type: 'string' }] },
  { type: 'function', name: 'balanceOf', stateMutability: 'view', inputs: [{ type: 'address' }], outputs: [{ type: 'uint256' }] },
]

// 你的钱包地址 lapland
const lapland = '0x2633a621a2e52f830d85abc7b1c78f69f013095d'

// 按下 name() 按钮：不传参，返回合约名字
const name = await client.readContract({ address: MyNFT, abi, functionName: 'name' })

// 按下 balanceOf(lapland) 按钮：传你的地址，返回你持有几个
const bal = await client.readContract({ address: MyNFT, abi, functionName: 'balanceOf', args: [lapland] })

console.log('合约名 name()        =', name)
console.log('lapland 持有数量      =', bal.toString(), '个')  // bal 是 BigInt，转字符串好看
