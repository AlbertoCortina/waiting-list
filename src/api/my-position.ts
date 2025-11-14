import { ethers } from "ethers"
import TokenEsperaAdminManifest from "@/contracts/TokenEsperaAdmin.json"

export const myPosition = async (
  signer: ethers.Signer,
): Promise<{ inList: boolean; position: number | null } | null> => {
  const address = process.env.BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS
  if (!address) {
    console.error("❌ Missing BUN_PUBLIC_CONTRACT_TOKEN_ADMIN_ADDRESS environment variable")
    return null
  }

  const contract = new ethers.Contract(
    address,
    TokenEsperaAdminManifest.abi,
    signer,
  )

  if (typeof contract.myPosition !== "function") {
    console.error("❌ Contract does not implement myPosition()")
    return null
  }

  try {
    // Solidity returns a tuple: [boolean, bigint]
    const result = await contract.myPosition()

    if (!Array.isArray(result) || result.length < 2) {
      console.error("Unexpected return format:", result)
      return null
    }

    const [inList, rawPosition] = result

    return { inList: Boolean(inList), position: Number(rawPosition) }
  } catch (err) {
    console.error("❌ Error calling myPosition():", err)
    return null
  }
}

export default myPosition
