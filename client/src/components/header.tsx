import { Link } from "wouter";
import { useWallet } from "@/contexts/WalletContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const { account, usdtBalance, isConnecting, isConnected, connectWallet, disconnectWallet } = useWallet();

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="sticky top-0 z-50 bg-bitnest-dark/95 backdrop-blur-md border-b border-bitnest-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-lg flex items-center justify-center">
                <i className="fas fa-bolt text-white text-sm"></i>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-bitnest-primary to-bitnest-secondary bg-clip-text text-transparent">
                BitNest
              </span>
              <div className="flex items-center space-x-1 bg-bitnest-accent/20 px-2 py-1 rounded-full">
                <i className="fas fa-shield-check text-bitnest-accent text-xs"></i>
                <span className="text-bitnest-accent text-xs font-medium">BSC Mainnet</span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex space-x-6">
            <Link href="/">
              <a className="text-gray-300 hover:text-bitnest-primary transition-colors" data-testid="link-dashboard">Dashboard</a>
            </Link>
            <Link href="/ecosystem">
              <a className="text-gray-300 hover:text-bitnest-primary transition-colors" data-testid="link-ecosystem">Ecosystem</a>
            </Link>
            <Link href="/calculator">
              <a className="text-gray-300 hover:text-bitnest-primary transition-colors" data-testid="link-calculator">ROI Calculator</a>
            </Link>
            <Link href="/admin">
              <a className="text-gray-300 hover:text-bitnest-primary transition-colors" data-testid="link-admin">Admin</a>
            </Link>
          </nav>

          {!isConnected ? (
            <Button 
              onClick={connectWallet}
              disabled={isConnecting}
              className="bg-gradient-to-r from-bitnest-primary to-bitnest-secondary px-6 py-2 rounded-full font-semibold text-black hover:shadow-lg hover:shadow-bitnest-primary/25 transition-all duration-300"
              data-testid="button-connect-wallet"
            >
              <i className="fas fa-wallet mr-2"></i>
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  className="bg-gradient-to-r from-bitnest-primary to-bitnest-secondary px-6 py-2 rounded-full font-semibold text-black hover:shadow-lg hover:shadow-bitnest-primary/25 transition-all duration-300"
                  data-testid="button-wallet-menu"
                >
                  <i className="fas fa-wallet mr-2"></i>
                  {formatAddress(account!)}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-bitnest-surface border-bitnest-primary/20">
                <DropdownMenuLabel className="text-white">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">My Wallet</p>
                    <p className="text-xs text-gray-400">{formatAddress(account!)}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-bitnest-primary/20" />
                <DropdownMenuItem className="text-white focus:bg-bitnest-primary/10 focus:text-white" data-testid="menu-item-usdt-balance">
                  <i className="fas fa-coins mr-2 text-bitnest-secondary"></i>
                  <span>USDT Balance: {parseFloat(usdtBalance).toFixed(2)}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-bitnest-primary/20" />
                <DropdownMenuItem 
                  onClick={disconnectWallet}
                  className="text-red-400 focus:bg-red-500/10 focus:text-red-400"
                  data-testid="button-disconnect-wallet"
                >
                  <i className="fas fa-sign-out-alt mr-2"></i>
                  <span>Disconnect</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
}
