import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AnalyticsResponse {
  totalUsers: number;
  activeUsers: number;
  dailyNewUsers: number;
}

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [notification, setNotification] = useState("");
  const { toast } = useToast();

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async (creds: { username: string; password: string }) => {
      const response = await apiRequest("POST", "/api/admin/login", creds);
      return response.json();
    },
    onSuccess: (data) => {
      if (data.success) {
        setIsLoggedIn(true);
        toast({
          title: "Login Successful",
          description: `Welcome, ${data.admin.username}!`,
        });
      }
    },
    onError: (error) => {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Use admin / bitnest2024",
        variant: "destructive",
      });
    }
  });

  // Send notification mutation
  const notificationMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/admin/notifications", {
        message,
        sentBy: null // Will be set by backend
      });
      return response.json();
    },
    onSuccess: () => {
      setNotification("");
      toast({
        title: "Notification Sent",
        description: "Notification has been sent to all users.",
      });
    },
    onError: (error) => {
      toast({
        title: "Failed to Send",
        description: "Unable to send notification. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Fetch analytics
  const { data: analytics, isLoading: analyticsLoading } = useQuery<AnalyticsResponse>({
    queryKey: ["/api/admin/analytics"],
    enabled: isLoggedIn,
  });

  const handleLogin = () => {
    if (!credentials.username || !credentials.password) {
      toast({
        title: "Missing Credentials",
        description: "Please enter both username and password.",
        variant: "destructive",
      });
      return;
    }
    loginMutation.mutate(credentials);
  };

  const handleSendNotification = () => {
    if (!notification.trim()) {
      toast({
        title: "Empty Message",
        description: "Please enter a notification message.",
        variant: "destructive",
      });
      return;
    }
    notificationMutation.mutate(notification);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCredentials({ username: "", password: "" });
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="py-16 min-h-screen">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
            <p className="text-gray-400">Secure access to BitNest platform management</p>
          </div>

          <Card className="bg-bitnest-surface border-bitnest-primary/20">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-user-shield text-white text-2xl"></i>
                  </div>
                  <h2 className="text-2xl font-bold">Admin Login</h2>
                </div>

                <div>
                  <Label htmlFor="username" className="text-gray-300 mb-2 block">
                    Admin Username
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter admin username"
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                  />
                </div>
                
                <div>
                  <Label htmlFor="password" className="text-gray-300 mb-2 block">
                    Admin Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter admin password"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  />
                </div>
                
                <Button 
                  onClick={handleLogin}
                  disabled={loginMutation.isPending}
                  className="w-full bg-gradient-to-r from-bitnest-primary to-bitnest-secondary text-black font-semibold hover:shadow-lg transition-all duration-300"
                >
                  {loginMutation.isPending ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Authenticating...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-sign-in-alt mr-2"></i>
                      Admin Login
                    </>
                  )}
                </Button>
                
                <div className="text-center text-sm text-gray-400 p-4 bg-bitnest-dark/50 rounded-lg">
                  <div className="font-medium mb-1">Default Credentials:</div>
                  <div>Username: <span className="text-bitnest-accent">admin</span></div>
                  <div>Password: <span className="text-bitnest-accent">bitnest2024</span></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Admin Dashboard</h1>
          <p className="text-xl text-gray-400">Manage BitNest platform operations</p>
          <div className="flex items-center justify-center mt-4">
            <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
              <i className="fas fa-circle text-xs mr-2"></i>
              Administrator Access Active
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Analytics Panel */}
          <Card className="bg-bitnest-surface border-bitnest-primary/20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-bitnest-primary">Platform Analytics</h2>
              
              {analyticsLoading ? (
                <div className="text-center py-8">
                  <i className="fas fa-spinner fa-spin text-bitnest-primary text-2xl mb-4"></i>
                  <p className="text-gray-400">Loading analytics...</p>
                </div>
              ) : analytics ? (
                <div className="space-y-4">
                  <div className="bg-bitnest-dark/50 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Total Users:</span>
                      <span className="text-2xl font-bold text-bitnest-accent">
                        {(analytics && 'totalUsers' in analytics ? analytics.totalUsers?.toLocaleString() : "0") || "0"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="bg-bitnest-dark/50 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Active Wallets:</span>
                      <span className="text-2xl font-bold text-bitnest-accent">
                        {(analytics && 'activeUsers' in analytics ? analytics.activeUsers?.toLocaleString() : "0") || "0"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="bg-bitnest-dark/50 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">New Today:</span>
                      <span className="text-2xl font-bold text-bitnest-accent">
                        {(analytics && 'dailyNewUsers' in analytics ? analytics.dailyNewUsers?.toLocaleString() : "0") || "0"}
                      </span>
                    </div>
                  </div>

                  <div className="bg-bitnest-dark/50 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Platform Status:</span>
                      <span className="text-green-400 font-semibold">
                        <i className="fas fa-check-circle mr-2"></i>Operational
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <i className="fas fa-exclamation-triangle text-yellow-500 text-2xl mb-4"></i>
                  <p>Unable to load analytics data</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Notifications Panel */}
          <Card className="bg-bitnest-surface border-bitnest-primary/20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-bitnest-primary">Send Notification</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="notification" className="text-gray-300 mb-2 block">
                    Broadcast Message
                  </Label>
                  <Textarea
                    id="notification"
                    placeholder="Enter notification message to send to all users..."
                    value={notification}
                    onChange={(e) => setNotification(e.target.value)}
                    className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary min-h-[120px]"
                    rows={5}
                  />
                </div>
                
                <Button 
                  onClick={handleSendNotification}
                  disabled={notificationMutation.isPending || !notification.trim()}
                  className="w-full bg-bitnest-primary text-black font-semibold hover:bg-bitnest-secondary transition-colors"
                >
                  {notificationMutation.isPending ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-bell mr-2"></i>
                      Send to All Users
                    </>
                  )}
                </Button>

                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                  <div className="flex items-start">
                    <i className="fas fa-info-circle text-yellow-500 mt-1 mr-3"></i>
                    <div>
                      <h4 className="font-semibold text-yellow-500 mb-1">Broadcast Notice</h4>
                      <p className="text-sm text-yellow-200">
                        This message will be sent to all registered users via email and in-app notifications.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Button className="bg-bitnest-dark border border-bitnest-primary/30 hover:border-bitnest-primary/50 p-6 h-auto">
            <div className="text-center">
              <i className="fas fa-database text-bitnest-primary text-2xl mb-2"></i>
              <div className="font-semibold">Database</div>
              <div className="text-xs text-gray-400">Manage Data</div>
            </div>
          </Button>

          <Button className="bg-bitnest-dark border border-bitnest-primary/30 hover:border-bitnest-primary/50 p-6 h-auto">
            <div className="text-center">
              <i className="fas fa-shield-alt text-bitnest-primary text-2xl mb-2"></i>
              <div className="font-semibold">Security</div>
              <div className="text-xs text-gray-400">System Security</div>
            </div>
          </Button>

          <Button className="bg-bitnest-dark border border-bitnest-primary/30 hover:border-bitnest-primary/50 p-6 h-auto">
            <div className="text-center">
              <i className="fas fa-chart-bar text-bitnest-primary text-2xl mb-2"></i>
              <div className="font-semibold">Reports</div>
              <div className="text-xs text-gray-400">Generate Reports</div>
            </div>
          </Button>

          <Button className="bg-bitnest-dark border border-bitnest-primary/30 hover:border-bitnest-primary/50 p-6 h-auto">
            <div className="text-center">
              <i className="fas fa-cog text-bitnest-primary text-2xl mb-2"></i>
              <div className="font-semibold">Settings</div>
              <div className="text-xs text-gray-400">Platform Config</div>
            </div>
          </Button>
        </div>

        {/* Logout Button */}
        <div className="text-center">
          <Button 
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3"
          >
            <i className="fas fa-sign-out-alt mr-2"></i>
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
