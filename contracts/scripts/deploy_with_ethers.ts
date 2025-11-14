import { deploy } from './ethers-lib'

(async () => {
  try {
    // 1️⃣ Deploy TokenEspera
    const token = await deploy("TokenEspera",[]);
    console.log(`TokenEspera: ${token.address}`);

    // 2️⃣ Deploy TokenEsperaAdmin (pass token address)
    const manager = await deploy("TokenEsperaAdmin", [token.address]);
    console.log(`TokenEsperaAdmin: ${manager.address}`);

    // 3️⃣ Transfer ownership of TokenEspera to manager
    const tx = await token.transferOwnership(manager.address);
    await tx.wait();

    console.log("🔗 Ownership transferred to manager!");
  } catch (e) {
    console.error("❌ Error deploying:", e.message);
  }
})();