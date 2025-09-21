import { useLiquidity } from "@/hooks/use-liquidity";
import { useEffect, useState } from "react";

export default function LiquidityDisplay() {
  const { data: liquidity, isLoading } = useLiquidity();
  const [displayValue, setDisplayValue] = useState("38,343,600");

  useEffect(() => {
    if (liquidity && 'amount' in liquidity && liquidity.amount) {
      setDisplayValue(Number(liquidity.amount).toLocaleString());
    }
  }, [liquidity]);

  return (
    <div className="relative mb-8">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-bitnest-primary/20 to-bitnest-secondary/20 blur-xl animate-flow"></div>
      
      {/* Liquid Stream Background */}
      <div className="absolute inset-0 animate-liquid-stream rounded-3xl opacity-30"></div>
      
      <div className="relative">
        <div className="text-6xl md:text-8xl font-black bg-gradient-to-r from-bitnest-primary to-bitnest-secondary bg-clip-text text-transparent mb-2 liquidity-shadow">
          {isLoading ? (
            <div className="animate-pulse">Loading...</div>
          ) : (
            displayValue
          )}
        </div>
        
        <div className="text-xl text-gray-400 font-medium tracking-wider mb-2">
          LIQUIDITY
        </div>
        
        <div className="text-sm text-bitnest-accent">
          <i className="fas fa-circle animate-pulse mr-2"></i>
          Live Updates from Contract: 0x92b7807bF19b7DDdf89b706143896d05228f3121
        </div>
        
        {liquidity && 'timestamp' in liquidity && liquidity.timestamp && (
          <div className="text-xs text-gray-500 mt-2">
            Last updated: {new Date(liquidity.timestamp).toLocaleString()}
          </div>
        )}
      </div>
    </div>
  );
}
