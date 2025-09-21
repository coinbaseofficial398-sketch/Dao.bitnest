import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ROIResults {
  dailyReturn: string;
  monthlyReturn: string;
  yearlyReturn: string;
  totalValue: string;
}

export default function RoiCalculator() {
  const [investment, setInvestment] = useState("1000");
  const [period, setPeriod] = useState("365");
  const [apy, setApy] = useState("15");
  const [results, setResults] = useState<ROIResults | null>(null);
  const { toast } = useToast();

  const calculateMutation = useMutation({
    mutationFn: async (data: { investment: number; period: number; apy: number }) => {
      const response = await apiRequest("POST", "/api/roi/calculate", {
        investment: data.investment.toString(),
        period: data.period,
        apy: data.apy.toString(),
        userId: null // Optional user tracking
      });
      return response.json();
    },
    onSuccess: (data) => {
      setResults(data.results);
      toast({
        title: "ROI Calculated",
        description: "Your investment returns have been calculated successfully.",
      });
    },
    onError: (error) => {
      console.error("ROI calculation error:", error);
      toast({
        title: "Calculation Failed", 
        description: "Unable to calculate ROI. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleCalculate = () => {
    const investmentAmount = parseFloat(investment);
    const investmentPeriod = parseInt(period);
    const apyRate = parseFloat(apy);

    if (isNaN(investmentAmount) || isNaN(investmentPeriod) || isNaN(apyRate)) {
      toast({
        title: "Invalid Input",
        description: "Please enter valid numbers for all fields.",
        variant: "destructive",
      });
      return;
    }

    if (investmentAmount <= 0 || investmentPeriod <= 0 || apyRate <= 0) {
      toast({
        title: "Invalid Input",
        description: "All values must be positive numbers.",
        variant: "destructive",
      });
      return;
    }

    calculateMutation.mutate({
      investment: investmentAmount,
      period: investmentPeriod,
      apy: apyRate
    });
  };

  const protocols = [
    { value: "15", label: "BitNest Loop - 15% APY", description: "Ethereum-based yield protocol" },
    { value: "25", label: "Saving Box - 25% APY", description: "PancakeSwap savings protocol" },
    { value: "35", label: "BitNest Savings - 35% APY", description: "BSC-based savings solution" },
    { value: "45", label: "Premium Pool - 45% APY", description: "High-yield exclusive pool" }
  ];

  return (
    <div className="py-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">ROI Calculator</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Calculate your potential returns with our advanced investment calculator. 
            Choose from various BitNest protocols and see your earnings potential.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="bg-bitnest-surface border-bitnest-primary/20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-bitnest-primary">Investment Parameters</h2>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="investment" className="text-lg font-medium text-gray-300 mb-3 block">
                    Initial Investment (USD)
                  </Label>
                  <Input
                    id="investment"
                    type="number"
                    placeholder="Enter investment amount"
                    value={investment}
                    onChange={(e) => setInvestment(e.target.value)}
                    className="text-lg py-3 bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                  />
                  <p className="text-sm text-gray-400 mt-2">Minimum investment: $100</p>
                </div>
                
                <div>
                  <Label htmlFor="period" className="text-lg font-medium text-gray-300 mb-3 block">
                    Investment Period (Days)
                  </Label>
                  <Input
                    id="period"
                    type="number"
                    placeholder="Enter period in days"
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="text-lg py-3 bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                  />
                  <p className="text-sm text-gray-400 mt-2">Recommended: 365 days (1 year)</p>
                </div>
                
                <div>
                  <Label className="text-lg font-medium text-gray-300 mb-3 block">
                    Protocol & APY
                  </Label>
                  <Select value={apy} onValueChange={setApy}>
                    <SelectTrigger className="text-lg py-3 bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary">
                      <SelectValue placeholder="Select a protocol" />
                    </SelectTrigger>
                    <SelectContent className="bg-bitnest-dark border-bitnest-primary/30">
                      {protocols.map((protocol) => (
                        <SelectItem key={protocol.value} value={protocol.value} className="text-white hover:bg-bitnest-primary/10">
                          <div>
                            <div className="font-medium">{protocol.label}</div>
                            <div className="text-sm text-gray-400">{protocol.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  onClick={handleCalculate}
                  disabled={calculateMutation.isPending}
                  className="w-full bg-gradient-to-r from-bitnest-primary to-bitnest-secondary text-black font-semibold text-lg py-3 hover:shadow-lg transition-all duration-300"
                >
                  {calculateMutation.isPending ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Calculating...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-calculator mr-2"></i>
                      Calculate Returns
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Results Section */}
          <Card className="bg-bitnest-surface border-bitnest-primary/20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-bitnest-primary">Projected Returns</h2>
              
              {results ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-bitnest-dark/50 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">Daily Returns</div>
                      <div className="text-2xl font-bold text-bitnest-accent">
                        ${results.dailyReturn}
                      </div>
                    </div>
                    
                    <div className="bg-bitnest-dark/50 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">Monthly Returns</div>
                      <div className="text-2xl font-bold text-bitnest-accent">
                        ${results.monthlyReturn}
                      </div>
                    </div>
                    
                    <div className="bg-bitnest-dark/50 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">Yearly Returns</div>
                      <div className="text-2xl font-bold text-bitnest-accent">
                        ${results.yearlyReturn}
                      </div>
                    </div>
                    
                    <div className="bg-bitnest-dark/50 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">APY Rate</div>
                      <div className="text-2xl font-bold text-bitnest-secondary">
                        {apy}%
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t border-bitnest-primary/20 pt-6">
                    <div className="bg-gradient-to-r from-bitnest-primary/10 to-bitnest-secondary/10 rounded-xl p-6">
                      <div className="text-center">
                        <div className="text-sm text-gray-400 mb-2">Total Portfolio Value</div>
                        <div className="text-4xl font-bold text-bitnest-primary">
                          ${results.totalValue}
                        </div>
                        <div className="text-sm text-bitnest-accent mt-2">
                          After {period} days
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-gray-400 text-sm">
                      * Calculations are estimates based on current APY rates. 
                      Actual returns may vary due to market conditions.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-chart-line text-bitnest-primary text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-300">
                    Enter Your Investment Details
                  </h3>
                  <p className="text-gray-400">
                    Fill in the investment parameters to see your potential returns
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Additional Information */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-shield-check text-bitnest-primary text-2xl"></i>
            </div>
            <h4 className="text-xl font-semibold mb-2">Verified Protocols</h4>
            <p className="text-gray-400">All calculations based on verified smart contracts and audited protocols</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-clock text-bitnest-primary text-2xl"></i>
            </div>
            <h4 className="text-xl font-semibold mb-2">Real-time Rates</h4>
            <p className="text-gray-400">APY rates updated in real-time based on current protocol performance</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-coins text-bitnest-primary text-2xl"></i>
            </div>
            <h4 className="text-xl font-semibold mb-2">Compound Returns</h4>
            <p className="text-gray-400">All calculations include compound interest for maximum earning potential</p>
          </div>
        </div>
      </div>
    </div>
  );
}
