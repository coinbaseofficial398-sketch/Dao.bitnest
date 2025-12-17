import LiquidityDisplay from "@/components/liquidity-display";
import NavigationGrid from "@/components/navigation-grid";
import { Link } from "wouter";

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      <section className="relative py-8 md:py-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-bitnest-primary rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-bitnest-secondary rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <LiquidityDisplay />

            <div className="max-w-4xl mx-auto mb-8">
              <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                <span className="bg-bitnest-secondary text-black px-4 py-2 rounded-full font-bold text-base md:text-lg">
                  №1
                </span>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white">
                  Join BitNest to create a new
                </h1>
              </div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Web 3.0 economy financial system
              </h2>
              
              <button 
                className="bg-gradient-to-r from-bitnest-primary to-bitnest-secondary px-8 py-4 rounded-full font-bold text-black text-base md:text-lg hover:shadow-xl hover:shadow-bitnest-primary/30 transition-all duration-300 transform hover:scale-105"
                data-testid="button-invite-friends"
              >
                <i className="fas fa-share-alt mr-2"></i>
                Invite Friends
              </button>
            </div>
          </div>

          <NavigationGrid />

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Link 
              href="/ecosystem"
              className="group bg-gradient-to-br from-bitnest-surface to-bitnest-dark border border-bitnest-primary/20 rounded-3xl p-6 hover:border-bitnest-primary/50 transition-all duration-300 transform hover:scale-105 block"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mr-4">
                  <i className="fas fa-coins text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white">Ecosystem</h3>
              </div>
              <p className="text-gray-400 mb-4">Explore BitNest DeFi protocols and earning opportunities</p>
              <div className="text-bitnest-primary group-hover:text-bitnest-secondary transition-colors">
                Explore Now <i className="fas fa-arrow-right ml-2"></i>
              </div>
            </Link>

            <Link 
              href="/calculator"
              className="group bg-gradient-to-br from-bitnest-surface to-bitnest-dark border border-bitnest-primary/20 rounded-3xl p-6 hover:border-bitnest-primary/50 transition-all duration-300 transform hover:scale-105 block"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mr-4">
                  <i className="fas fa-calculator text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white">ROI Calculator</h3>
              </div>
              <p className="text-gray-400 mb-4">Calculate your potential returns with our advanced tool</p>
              <div className="text-bitnest-primary group-hover:text-bitnest-secondary transition-colors">
                Calculate <i className="fas fa-arrow-right ml-2"></i>
              </div>
            </Link>

            <div className="group bg-gradient-to-br from-bitnest-surface to-bitnest-dark border border-bitnest-primary/20 rounded-3xl p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mr-4">
                  <i className="fas fa-shield-alt text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white">Decentralized</h3>
              </div>
              <p className="text-gray-400 mb-4">No one can modify BitNest smart contracts operation</p>
              <div className="text-bitnest-accent">
                <i className="fas fa-check-circle mr-2"></i>Secured
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
