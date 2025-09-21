import LiquidityDisplay from "@/components/liquidity-display";
import NavigationGrid from "@/components/navigation-grid";
import TechnicalIntegrations from "@/components/technical-integrations";
import { Link } from "wouter";

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      {/* Main Dashboard Section */}
      <section className="relative py-12 overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-bitnest-primary rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-bitnest-secondary rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            {/* Live Liquidity Display */}
            <LiquidityDisplay />

            <div className="max-w-4xl mx-auto mb-8">
              <div className="flex items-center justify-center mb-4">
                <span className="bg-bitnest-secondary text-black px-4 py-2 rounded-full font-bold text-lg mr-4">
                  №1
                </span>
                <h1 className="text-3xl md:text-5xl font-bold">Join BitNest to create a new</h1>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Web 3.0 economy financial system</h2>
              
              {/* Invite Friends Button */}
              <button className="bg-gradient-to-r from-bitnest-primary to-bitnest-secondary px-8 py-4 rounded-full font-bold text-black text-lg hover:shadow-xl hover:shadow-bitnest-primary/30 transition-all duration-300 transform hover:scale-105 mb-8">
                <i className="fas fa-users mr-2"></i>Invite Friends
              </button>
            </div>
          </div>

          {/* BitNest Zone Navigation */}
          <NavigationGrid />

          {/* Quick Access Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Link href="/ecosystem">
              <a className="group bg-gradient-to-br from-bitnest-surface to-bitnest-dark border border-bitnest-primary/20 rounded-3xl p-6 hover:border-bitnest-primary/50 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mr-4">
                    <i className="fas fa-coins text-white text-xl"></i>
                  </div>
                  <h3 className="text-xl font-bold">Ecosystem</h3>
                </div>
                <p className="text-gray-400 mb-4">Explore BitNest DeFi protocols and earning opportunities</p>
                <div className="text-bitnest-primary group-hover:text-bitnest-secondary transition-colors">
                  Explore Now <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </a>
            </Link>

            <Link href="/calculator">
              <a className="group bg-gradient-to-br from-bitnest-surface to-bitnest-dark border border-bitnest-primary/20 rounded-3xl p-6 hover:border-bitnest-primary/50 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mr-4">
                    <i className="fas fa-calculator text-white text-xl"></i>
                  </div>
                  <h3 className="text-xl font-bold">ROI Calculator</h3>
                </div>
                <p className="text-gray-400 mb-4">Calculate your potential returns with our advanced tool</p>
                <div className="text-bitnest-primary group-hover:text-bitnest-secondary transition-colors">
                  Calculate <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </a>
            </Link>

            <div className="group bg-gradient-to-br from-bitnest-surface to-bitnest-dark border border-bitnest-primary/20 rounded-3xl p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mr-4">
                  <i className="fas fa-shield-alt text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold">Decentralized</h3>
              </div>
              <p className="text-gray-400 mb-4">No one can modify BitNest smart contracts operation</p>
              <div className="text-bitnest-accent">
                <i className="fas fa-check-circle mr-2"></i>Secured
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Integrations */}
      <TechnicalIntegrations />
    </div>
  );
}
