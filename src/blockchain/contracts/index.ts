require("dotenv").config();
import { ethers } from "ethers";
//import Contrats from "./contracts/5.json";

import ABIs from './contracts/abis.json';
import Addresses from './contracts/addresses.json';

const RPCS = {
  1: "http://13.59.118.124/eth",
  250: "https://rpc.ftm.tools/",
  4002: "https://rpc.testnet.fantom.network",
  5: "https://rpc.ankr.com/eth_goerli",
  1337: "http://localhost:7545",
  31337: "http://localhost:8545/",
  421613: 'https://endpoints.omniatech.io/v1/arbitrum/goerli/public'
};

export const supportChainId = 421613;

export const providers = {
  421613: new ethers.providers.JsonRpcProvider(RPCS[421613]),
  26: new ethers.providers.JsonRpcProvider(RPCS[26]),
  5: new ethers.providers.JsonRpcProvider(RPCS[5]),
};

export const wallet = new ethers.Wallet(
  process.env.PRIVATEKEY,
  providers[supportChainId]
);

// export const routerContract = new ethers.Contract(
//   ctokenAddr.stakingRouter,
//   ctokenAbi.router,
//   wallet
// );
// export const cTokenContract = new ethers.Contract(
//   ctokenAddr.cTokenToken,
//   ctokenAbi.ERC20,
//   providers[supportChainId]
// );

export const marketplaceContract = new ethers.Contract(
  Addresses.Marketplace,
  ABIs.Marketplace,
  providers[supportChainId]
);

export const makeNFTContract = (address: string) => {
  return new ethers.Contract(
    address,
    ABIs.NFT,
    providers[supportChainId]
  )
}