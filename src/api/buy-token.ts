import { ethers } from "ethers"
import TokenEsperaAdminManifest from "@/contracts/TokenEsperaAdmin.json"

export const buyToken = async (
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

  if (typeof contract.buyToken !== "function") {
    console.error("❌ Contract does not implement buyToken()")
    return null
  }

  console.log("Calling buyToken")

  const tx = await contract.buyToken({
    value: ethers.parseEther("0.01"),
  })
  return await tx.wait()
}

export default buyToken
