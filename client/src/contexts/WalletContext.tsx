import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BrowserProvider, Contract, formatUnits, parseUnits } from 'ethers';

const BSC_MAINNET_CHAIN_ID = '0x38';
const BSC_MAINNET_PARAMS = {
  chainId: BSC_MAINNET_CHAIN_ID,
  chainName: 'Binance Smart Chain',
  nativeCurrency: {
    name: 'BNB',
    symbol: 'BNB',
    decimals: 18
  },
  rpcUrls: ['https://bsc-dataseed.binance.org/'],
  blockExplorerUrls: ['https://bscscan.com/']
};

export const USDT_CONTRACT_ADDRESS = '0x55d398326f99059fF775485246999027B3197955';
export const DEPOSIT_WALLET_ADDRESS = '0xC8924fd9520540945E3Ce8A4b5282bacc380E825';

const USDT_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function approve(address spender, uint256 amount) returns (bool)'
];

interface WalletContextType {
  account: string | null;
  usdtBalance: string;
  isConnecting: boolean;
  isConnected: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  sendUSDT: (amount: string) => Promise<string>;
  switchToBSC: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<string | null>(null);
  const [usdtBalance, setUsdtBalance] = useState<string>('0');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const switchToBSC = async () => {
    if (!window.ethereum) return;

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: BSC_MAINNET_CHAIN_ID }],
      });
    } catch (switchError: any) {
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [BSC_MAINNET_PARAMS],
          });
        } catch (addError) {
          console.error('Failed to add BSC network:', addError);
          throw new Error('Please add BSC network to your wallet');
        }
      } else {
        throw switchError;
      }
    }
  };

  const fetchUSDTBalance = async (address: string) => {
    try {
      if (!window.ethereum) return;

      const provider = new BrowserProvider(window.ethereum);
      const usdtContract = new Contract(USDT_CONTRACT_ADDRESS, USDT_ABI, provider);
      
      const balance = await usdtContract.balanceOf(address);
      const decimals = await usdtContract.decimals();
      const formattedBalance = formatUnits(balance, decimals);
      
      setUsdtBalance(formattedBalance);
    } catch (error) {
      console.error('Error fetching USDT balance:', error);
      setUsdtBalance('0');
    }
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask or another Web3 wallet to use BitNest');
      return;
    }

    setIsConnecting(true);
    try {
      await switchToBSC();

      const provider = new BrowserProvider(window.ethereum);
      const accounts = await provider.send('eth_requestAccounts', []);
      
      if (accounts && accounts.length > 0) {
        const userAccount = accounts[0];
        setAccount(userAccount);
        setIsConnected(true);
        
        await fetchUSDTBalance(userAccount);
        
        localStorage.setItem('walletConnected', 'true');
        localStorage.setItem('walletAddress', userAccount);

        await fetch('/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ walletAddress: userAccount })
        });
      }
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      alert('Failed to connect wallet. Please ensure you are on BSC Mainnet.');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setUsdtBalance('0');
    setIsConnected(false);
    localStorage.removeItem('walletConnected');
    localStorage.removeItem('walletAddress');
  };

  const sendUSDT = async (amount: string): Promise<string> => {
    if (!account || !window.ethereum) {
      throw new Error('Wallet not connected');
    }

    try {
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const usdtContract = new Contract(USDT_CONTRACT_ADDRESS, USDT_ABI, signer);

      const decimals = await usdtContract.decimals();
      const amountInWei = parseUnits(amount, decimals);

      const tx = await usdtContract.transfer(DEPOSIT_WALLET_ADDRESS, amountInWei);
      
      await tx.wait();

      await fetchUSDTBalance(account);

      await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: account,
          fromAddress: account,
          amount: amount,
          txHash: tx.hash,
          status: 'completed'
        })
      });

      return tx.hash;
    } catch (error: any) {
      console.error('Error sending USDT:', error);
      throw new Error(error.message || 'Failed to send USDT');
    }
  };

  useEffect(() => {
    const autoConnect = async () => {
      const wasConnected = localStorage.getItem('walletConnected');
      const savedAddress = localStorage.getItem('walletAddress');
      
      if (wasConnected && savedAddress && window.ethereum) {
        try {
          const provider = new BrowserProvider(window.ethereum);
          const accounts = await provider.send('eth_accounts', []);
          
          if (accounts && accounts.includes(savedAddress)) {
            const chainId = await window.ethereum.request({ method: 'eth_chainId' });
            
            if (chainId === BSC_MAINNET_CHAIN_ID) {
              setAccount(savedAddress);
              setIsConnected(true);
              await fetchUSDTBalance(savedAddress);
            } else {
              await switchToBSC();
              setAccount(savedAddress);
              setIsConnected(true);
              await fetchUSDTBalance(savedAddress);
            }
          }
        } catch (error) {
          console.error('Auto-connect failed:', error);
          localStorage.removeItem('walletConnected');
          localStorage.removeItem('walletAddress');
        }
      }
    };

    autoConnect();

    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else if (accounts[0] !== account) {
          setAccount(accounts[0]);
          fetchUSDTBalance(accounts[0]);
          localStorage.setItem('walletAddress', accounts[0]);
        }
      };

      const handleChainChanged = (chainId: string) => {
        if (chainId !== BSC_MAINNET_CHAIN_ID) {
          alert('Please switch to BSC Mainnet to use BitNest');
          switchToBSC();
        }
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum?.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [account]);

  return (
    <WalletContext.Provider
      value={{
        account,
        usdtBalance,
        isConnecting,
        isConnected,
        connectWallet,
        disconnectWallet,
        sendUSDT,
        switchToBSC
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}

declare global {
  interface Window {
    ethereum?: any;
  }
}
