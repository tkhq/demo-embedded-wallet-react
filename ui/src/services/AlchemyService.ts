import { Alchemy, Network } from "alchemy-sdk";

const apiKey = process.env.REACT_APP_ALCHEMY_API_KEY;

if (!apiKey) {
  throw new Error('REACT_APP_ALCHEMY_API_KEY must be configured before starting the UI.');
}

const settings = {
  apiKey,
  network: Network.ETH_SEPOLIA,
};

export const alchemy = new Alchemy(settings);
