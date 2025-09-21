import { useQuery } from "@tanstack/react-query";

export function useLiquidity() {
  return useQuery({
    queryKey: ["/api/liquidity/latest"],
    refetchInterval: 5000, // Refetch every 5 seconds for live updates
    retry: 3,
  });
}
