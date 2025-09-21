// Contract utilities for BitNest
export const BITNEST_CONTRACT_ADDRESS = "0x92b7807bF19b7DDdf89b706143896d05228f3121";
export const DEPOSIT_WALLET_ADDRESS = "0xC8924fd9520540945E3Ce8A4b5282bacc380E825";

export interface ContractData {
  address: string;
  liquidity: string;
  lastUpdated: Date;
}

// Mock contract interaction - in production this would use Web3 or ethers.js
export async function fetchContractLiquidity(contractAddress: string): Promise<string> {
  try {
    // Simulate API call to blockchain
    const response = await fetch(`/api/liquidity/latest`);
    if (!response.ok) {
      throw new Error('Failed to fetch liquidity data');
    }
    
    const data = await response.json();
    return data.amount || "38343600";
  } catch (error) {
    console.error('Error fetching contract liquidity:', error);
    return "38343600"; // Fallback value
  }
}

export function formatLiquidity(amount: string | number): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  return numAmount.toLocaleString();
}

export function isValidWalletAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}
