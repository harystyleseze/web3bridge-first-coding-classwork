import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@nomicfoundation/hardhat-verify";
import dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.30",
  networks: {
    CeloSepolia: {
      url: process.env.CELO_SEPOLIA_RPC_URL || "",
      accounts: process.env.ACCOUNT_PRIVATE_KEY
        ? [process.env.ACCOUNT_PRIVATE_KEY]
        : [],
    },
  },
  etherscan: {
    apiKey: {
      CeloSepolia: process.env.ETHERSCAN_API_KEY || "abc",
    },
  },
};

export default config;
