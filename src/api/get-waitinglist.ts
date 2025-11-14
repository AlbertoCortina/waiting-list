import { ethers } from "ethers"
import TokenEsperaAdminManifest from "@/contracts/TokenEsperaAdmin.json"

export const getWaitingList = async (
  signer: ethers.Signer,
): Promise<string[] | null> => {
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

  if (typeof contract.getWaitingList !== "function") {
    console.error("❌ Contract does not implement getWaitingList()")
    return null
  }

  console.log("Calling getWaitingList")

  return await contract.getWaitingList()
}

export default getWaitingList
