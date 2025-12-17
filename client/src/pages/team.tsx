import { useWallet } from "@/contexts/WalletContext";

export default function Team() {
  const { isConnected, account, connectWallet, isConnecting } = useWallet();

  return (
    <div className="py-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">My Team</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Build and manage your referral network. Earn passive income through team building and community growth.
          </p>
        </div>

        {/* Team Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-users text-bitnest-primary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">0</div>
            <div className="text-gray-400">Total Team Members</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-star text-bitnest-secondary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">0</div>
            <div className="text-gray-400">Active Referrals</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-coins text-bitnest-accent text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">$0.00</div>
            <div className="text-gray-400">Team Earnings</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-chart-line text-bitnest-primary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">0%</div>
            <div className="text-gray-400">Commission Rate</div>
          </div>
        </div>

        {/* Referral Link */}
        <div className="bg-bitnest-surface rounded-3xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-bitnest-primary">Your Referral Link</h2>
          <div className="flex items-center space-x-4">
            <div className="flex-1 bg-bitnest-dark rounded-lg p-4">
              <div className="text-gray-300 font-mono text-sm break-all">
                https://bitnest.finance/ref/your-referral-code
              </div>
            </div>
            <button className="bg-gradient-to-r from-bitnest-primary to-bitnest-secondary px-6 py-3 rounded-lg font-semibold text-black hover:shadow-lg transition-all duration-300">
              <i className="fas fa-copy mr-2"></i>Copy Link
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            Share this link to invite friends and earn commission on their investments
          </p>
        </div>

        {/* Team Building Guide */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-bitnest-surface rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6">How to Build Your Team</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-bitnest-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Share Your Link</h4>
                  <p className="text-gray-400 text-sm">Share your unique referral link with friends and family</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-bitnest-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Guide New Members</h4>
                  <p className="text-gray-400 text-sm">Help them understand BitNest and make their first investment</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-bitnest-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Earn Commissions</h4>
                  <p className="text-gray-400 text-sm">Receive passive income from your team's activities</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-bitnest-surface rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6">Commission Structure</h3>
            <div className="space-y-4">
              <div className="bg-bitnest-dark/50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Level 1 (Direct)</span>
                  <span className="text-bitnest-accent font-bold">10%</span>
                </div>
              </div>

              <div className="bg-bitnest-dark/50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Level 2</span>
                  <span className="text-bitnest-accent font-bold">5%</span>
                </div>
              </div>

              <div className="bg-bitnest-dark/50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Level 3</span>
                  <span className="text-bitnest-accent font-bold">3%</span>
                </div>
              </div>

              <div className="bg-bitnest-dark/50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Leadership Bonus</span>
                  <span className="text-bitnest-accent font-bold">Up to 15%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Connect Wallet CTA */}
        {!isConnected ? (
          <div className="text-center">
            <div className="bg-gradient-to-r from-bitnest-primary/10 to-bitnest-secondary/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4">Connect Your Wallet to Get Started</h3>
              <p className="text-gray-400 mb-6">
                Connect your wallet to access your referral dashboard and start building your team
              </p>
              <button 
                onClick={connectWallet}
                disabled={isConnecting}
                className="bg-gradient-to-r from-bitnest-primary to-bitnest-secondary px-8 py-4 rounded-full font-bold text-black text-lg hover:shadow-xl hover:shadow-bitnest-primary/30 transition-all duration-300 transform hover:scale-105"
                data-testid="button-connect-wallet-team"
              >
                <i className="fas fa-wallet mr-2"></i>
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="bg-gradient-to-r from-bitnest-primary/10 to-bitnest-secondary/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-bitnest-primary">Wallet Connected</h3>
              <p className="text-gray-400 mb-2">Your wallet is connected</p>
              <p className="text-bitnest-accent font-mono">{account?.slice(0, 6)}...{account?.slice(-4)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
