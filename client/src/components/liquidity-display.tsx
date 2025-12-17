import { useLiquidity } from "@/hooks/use-liquidity";
import { useEffect, useState } from "react";

export default function LiquidityDisplay() {
  const { data: liquidity, isLoading } = useLiquidity();
  const [displayValue, setDisplayValue] = useState("34,506,096");

  useEffect(() => {
    if (liquidity?.amount) {
      setDisplayValue(Number(liquidity.amount).toLocaleString());
    }
  }, [liquidity]);

  return (
    <div className="relative mb-8 text-center">
      <div className="inline-block relative">
        <div className="absolute inset-0 bg-gradient-to-r from-bitnest-primary/20 to-bitnest-secondary/20 blur-2xl animate-pulse"></div>
        
        <div className="relative">
          <div className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-bitnest-primary to-bitnest-secondary bg-clip-text text-transparent mb-2 tracking-tight" data-testid="text-liquidity-value">
            {isLoading ? (
              <div className="animate-pulse">Loading...</div>
            ) : (
              displayValue
            )}
          </div>
          
          <div className="text-lg md:text-xl text-gray-400 font-medium tracking-widest uppercase">
            Liquidity
          </div>
        </div>
      </div>
    </div>
  );
}
