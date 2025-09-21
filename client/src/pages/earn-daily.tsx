import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function EarnDaily() {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const { toast } = useToast();

  // Mock daily tasks data - in production this would come from API
  const dailyTasks = [
    {
      id: "login",
      title: "Daily Login",
      description: "Log in to BitNest platform daily",
      reward: "10 BNT",
      progress: 100,
      completed: true,
      icon: "fas fa-sign-in-alt"
    },
    {
      id: "invest",
      title: "Make an Investment",
      description: "Invest in any BitNest protocol",
      reward: "50 BNT",
      progress: 0,
      completed: false,
      icon: "fas fa-coins"
    },
    {
      id: "refer",
      title: "Invite Friends",
      description: "Refer 3 new users to BitNest",
      reward: "100 BNT",
      progress: 33,
      completed: false,
      icon: "fas fa-users"
    },
    {
      id: "social",
      title: "Social Media Task",
      description: "Follow BitNest on social media",
      reward: "25 BNT",
      progress: 75,
      completed: false,
      icon: "fab fa-twitter"
    }
  ];

  const stakingPools = [
    {
      name: "BNT Staking Pool",
      apy: "45%",
      lockPeriod: "30 days",
      minStake: "100 BNT",
      totalStaked: "1,250,000 BNT",
      icon: "fas fa-lock"
    },
    {
      name: "LP Token Staking",
      apy: "65%", 
      lockPeriod: "60 days",
      minStake: "50 LP",
      totalStaked: "850,000 LP",
      icon: "fas fa-exchange-alt"
    },
    {
      name: "High Yield Pool",
      apy: "85%",
      lockPeriod: "90 days", 
      minStake: "500 BNT",
      totalStaked: "2,100,000 BNT",
      icon: "fas fa-chart-line"
    }
  ];

  const completeMission = useMutation({
    mutationFn: async (taskId: string) => {
      // Simulate API call for task completion
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true, reward: "Task completed!" };
    },
    onSuccess: (data) => {
      toast({
        title: "Mission Completed!",
        description: "Rewards have been added to your account.",
      });
    },
    onError: () => {
      toast({
        title: "Mission Failed",
        description: "Unable to complete mission. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleCompleteTask = (taskId: string) => {
    completeMission.mutate(taskId);
  };

  return (
    <div className="py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Earn Daily</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Complete daily missions, stake your tokens, and participate in yield farming to maximize your earnings.
          </p>
        </div>

        {/* Earnings Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-coins text-bitnest-primary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">0 BNT</div>
            <div className="text-gray-400">Today's Earnings</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-calendar-check text-bitnest-secondary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">0</div>
            <div className="text-gray-400">Streak Days</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-trophy text-bitnest-accent text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">0</div>
            <div className="text-gray-400">Missions Completed</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-percentage text-bitnest-primary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">0%</div>
            <div className="text-gray-400">Total APY</div>
          </div>
        </div>

        {/* Daily Missions */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Daily Missions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {dailyTasks.map((task) => (
              <Card key={task.id} className="bg-bitnest-surface border-bitnest-primary/20 hover:border-bitnest-primary/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 ${task.completed ? 'bg-green-500/20' : 'bg-bitnest-primary/20'} rounded-xl flex items-center justify-center`}>
                        <i className={`${task.icon} ${task.completed ? 'text-green-400' : 'text-bitnest-primary'} text-xl`}></i>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{task.title}</h3>
                        <p className="text-gray-400 text-sm">{task.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-bitnest-accent font-bold">{task.reward}</div>
                      {task.completed && (
                        <div className="text-green-400 text-sm">
                          <i className="fas fa-check mr-1"></i>Completed
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-bitnest-accent">{task.progress}%</span>
                    </div>
                    <Progress 
                      value={task.progress} 
                      className="h-2"
                    />
                  </div>

                  {!task.completed ? (
                    <Button 
                      onClick={() => handleCompleteTask(task.id)}
                      disabled={completeMission.isPending}
                      className="w-full bg-gradient-to-r from-bitnest-primary to-bitnest-secondary text-black font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      {completeMission.isPending ? (
                        <>
                          <i className="fas fa-spinner fa-spin mr-2"></i>
                          Completing...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-play mr-2"></i>
                          Start Mission
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button disabled className="w-full bg-green-500/20 text-green-400 cursor-not-allowed">
                      <i className="fas fa-check mr-2"></i>
                      Completed
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Staking Pools */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Staking Pools</h2>
          <div className="grid lg:grid-cols-3 gap-6">
            {stakingPools.map((pool, index) => (
              <Card key={index} className="bg-bitnest-surface border-bitnest-primary/20 hover:border-bitnest-primary/50 transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mr-4">
                      <i className={`${pool.icon} text-white text-xl`}></i>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{pool.name}</h3>
                      <div className="text-bitnest-accent font-semibold">APY: {pool.apy}</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Lock Period:</span>
                      <span className="text-white">{pool.lockPeriod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Minimum Stake:</span>
                      <span className="text-white">{pool.minStake}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total Staked:</span>
                      <span className="text-bitnest-accent">{pool.totalStaked}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-bitnest-primary to-bitnest-secondary text-black font-semibold hover:shadow-lg transition-all duration-300">
                    <i className="fas fa-lock mr-2"></i>
                    Stake Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Yield Farming */}
        <div className="bg-bitnest-surface rounded-3xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Yield Farming</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Provide liquidity to earn farming rewards. Higher liquidity provision means higher rewards and APY.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-bitnest-dark/50 rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-seedling text-bitnest-primary text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">BNT/ETH Pool</h4>
              <div className="text-bitnest-accent font-bold text-2xl mb-2">120% APY</div>
              <p className="text-gray-400 text-sm mb-4">High yield farming pool</p>
              <Button className="w-full bg-bitnest-primary text-black font-semibold">
                Add Liquidity
              </Button>
            </div>

            <div className="bg-bitnest-dark/50 rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-bitnest-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-chart-bar text-bitnest-secondary text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">BNT/USDT Pool</h4>
              <div className="text-bitnest-accent font-bold text-2xl mb-2">95% APY</div>
              <p className="text-gray-400 text-sm mb-4">Stable yield farming</p>
              <Button className="w-full bg-bitnest-primary text-black font-semibold">
                Add Liquidity
              </Button>
            </div>

            <div className="bg-bitnest-dark/50 rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-bitnest-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-fire text-bitnest-accent text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">BNT/BNB Pool</h4>
              <div className="text-bitnest-accent font-bold text-2xl mb-2">150% APY</div>
              <p className="text-gray-400 text-sm mb-4">Premium farming pool</p>
              <Button className="w-full bg-bitnest-primary text-black font-semibold">
                Add Liquidity
              </Button>
            </div>
          </div>

          <div className="text-center mt-8">
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 max-w-2xl mx-auto">
              <div className="flex items-start">
                <i className="fas fa-info-circle text-yellow-500 mt-1 mr-3"></i>
                <div>
                  <h4 className="font-semibold text-yellow-500 mb-1">Farming Rewards</h4>
                  <p className="text-sm text-yellow-200">
                    Farming rewards are distributed daily and can be claimed anytime. 
                    APY rates are variable and depend on total pool liquidity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
