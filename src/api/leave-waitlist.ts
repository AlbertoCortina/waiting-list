import { ethers } from "ethers"
import TokenEsperaAdminManifest from "@/contracts/TokenEsperaAdmin.json"

export const leaveWaitlist = async (
  signer: ethers.Signer,
): Promise<ethers.ContractTransactionReceipt | null> => {
  const address = process.env.BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS
  if (!address) {
    console.error("❌ Missing BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS environment variable")
    return null
  }

  const contract = new ethers.Contract(
    process.env.BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS,
    TokenEsperaAdminManifest.abi,
    signer,
  )

  if (typeof contract.leaveWaitlist !== "function") {
    console.error("❌ Contract does not implement leaveWaitlist()")
    return null
  }

  console.log("Calling leaveWaitlist")

  const tx = await contract.leaveWaitlist()
  return await tx.wait()
}

export default leaveWaitlist
