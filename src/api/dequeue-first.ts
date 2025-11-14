import { ethers } from "ethers"
import TokenEsperaAdminManifest from "@/contracts/TokenEsperaAdmin.json"

/**
 * Calls the contract's dequeueFirst() function using the provided signer.
 * Returns the transaction receipt once mined, or null if there was a setup issue.
 */
export const dequeueFirst = async (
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

  if (typeof contract.dequeueFirst !== "function") {
    console.error("❌ Contract does not implement dequeueFirst()")
    return null
  }

  console.log("Calling dequeueFirst")

  const tx = await contract.dequeueFirst()
  return await tx.wait()
}

export default dequeueFirst
