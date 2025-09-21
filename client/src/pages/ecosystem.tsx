export default function Ecosystem() {
  const ecosystemProjects = [
    {
      name: "BitNest Loop",
      description: "A circulation yield protocol based on the Ethereum Virtual Machine (EVM) enables individuals to provide cryptocurrency liquidity risk-free and earn returns.",
      icon: "fas fa-bolt",
      status: "active",
      apy: "15%",
      link: "#loop"
    },
    {
      name: "Saving Box",
      description: "A PancakeSwap protocol based on blockchain technology, designed to provide users with safe and efficient savings services.",
      icon: "fas fa-piggy-bank",
      status: "active",
      apy: "25%",
      link: "#savings"
    },
    {
      name: "BitNest Savings",
      description: "A cryptocurrency savings protocol based on the Binance Smart Chain network, designed to provide users with a secure and efficient savings solution.",
      icon: "fas fa-vault",
      status: "coming-soon",
      apy: "35%",
      link: "#bitnest-savings"
    },
    {
      name: "BitNest DAO",
      description: "Aimed at achieving a fair distribution of MellionCoin through a presale program, providing sustainable support for the development of BitNest's ecosystem.",
      icon: "fas fa-vote-yea",
      status: "coming-soon",
      apy: "45%",
      link: "#dao"
    }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">BitNest Ecosystem</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explore our comprehensive DeFi ecosystem designed to provide sustainable yields and secure financial services
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {ecosystemProjects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-bitnest-surface to-bitnest-dark border border-bitnest-primary/20 rounded-3xl p-8 hover:border-bitnest-primary/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mr-4">
                  <i className={`${project.icon} text-white text-xl`}></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{project.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-bitnest-accent font-semibold">APY: {project.apy}</span>
                    {project.status === 'active' && (
                      <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs">Active</span>
                    )}
                    {project.status === 'coming-soon' && (
                      <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full text-xs">Coming Soon</span>
                    )}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-400 mb-6">{project.description}</p>
              
              {project.status === 'active' ? (
                <a
                  href={project.link}
                  className="bg-gradient-to-r from-bitnest-primary to-bitnest-secondary px-6 py-3 rounded-full font-semibold text-black hover:shadow-lg transition-all duration-300 inline-block"
                >
                  Join Now
                </a>
              ) : (
                <button className="bg-gray-600 px-6 py-3 rounded-full font-semibold text-gray-300 cursor-not-allowed">
                  Coming Soon
                </button>
              )}
            </div>
          ))}

          {/* Decentralization Feature */}
          <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-br from-bitnest-surface to-bitnest-dark border border-bitnest-primary/20 rounded-3xl p-8 hover:border-bitnest-primary/50 transition-all duration-300">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-shield-alt text-white text-2xl"></i>
              </div>
              <h3 className="text-3xl font-bold mb-4">Decentralization</h3>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                No one, not even the creators of the code, can modify the operation of any BitNest smart contracts.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-lock text-bitnest-primary text-2xl"></i>
            </div>
            <h4 className="text-xl font-semibold mb-2">Security First</h4>
            <p className="text-gray-400">All protocols are audited and secured by leading blockchain security firms</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-chart-line text-bitnest-primary text-2xl"></i>
            </div>
            <h4 className="text-xl font-semibold mb-2">High Yields</h4>
            <p className="text-gray-400">Competitive APY rates across all our DeFi protocols and services</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-users text-bitnest-primary text-2xl"></i>
            </div>
            <h4 className="text-xl font-semibold mb-2">Community Driven</h4>
            <p className="text-gray-400">Built by the community, for the community with transparent governance</p>
          </div>
        </div>
      </div>
    </div>
  );
}
