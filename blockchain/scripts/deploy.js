const hre = require("hardhat");

async function main() {
  console.log("Deploying MedicineLedger contract...");

  const MedicineLedger = await hre.ethers.getContractFactory("MedicineLedger");
  const medicineLedger = await MedicineLedger.deploy();

  await medicineLedger.waitForDeployment();

  const address = await medicineLedger.getAddress();
  console.log("✅ MedicineLedger deployed to:", address);
  console.log("\n📋 Contract ABI saved in artifacts/contracts/MedicineLedger.sol/MedicineLedger.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

