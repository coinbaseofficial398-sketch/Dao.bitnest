import { useQuery } from "@tanstack/react-query";

interface LiquidityResponse {
  contractAddress: string;
  amount: string;
  timestamp: string | Date;
}

export function useLiquidity() {
  return useQuery<LiquidityResponse>({
    queryKey: ["/api/liquidity/latest"],
    refetchInterval: 5000, // Refetch every 5 seconds for live updates
    retry: 3,
  });
}
