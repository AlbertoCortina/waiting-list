import { ethers } from "ethers"
import TokenEsperaAdminManifest from "@/contracts/TokenEsperaAdmin.json"
import TokenEsperaManifest from "@/contracts/TokenEspera.json"

export const joinWaitlist = async (
  signer: ethers.Signer,
): Promise<ethers.ContractTransactionReceipt | null> => {
  const address = process.env.BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS
  if (!address) {
    console.error("❌ Missing BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS environment variable")
    return null
  }

  const token = new ethers.Contract(
    process.env.BUN_PUBLIC_CONTRACT_TOKEN_ADDRESS,
    TokenEsperaManifest.abi,
    signer,
  )
  
  if (typeof token.approve !== "function") {
    console.error("❌ Contract does not implement approve()")
    return null
  }
  
  const contract = new ethers.Contract(
    process.env.BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS,
    TokenEsperaAdminManifest.abi,
    signer,
  )

  if (typeof contract.joinWaitlist !== "function") {
    console.error("❌ Contract does not implement joinWaitlist()")
    return null
  }

  console.log("Calling joinWaitlist")

  const approveTx = await token.approve(process.env.BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS, ethers.parseEther("1"))
  await approveTx.wait()
  
  const tx = await contract.joinWaitlist()
  return await tx.wait()
}

export default joinWaitlist
