export default function TechnicalIntegrations() {
  const integrations = [
    {
      name: "MetaMask",
      icon: "fab fa-firefox",
      bgColor: "bg-orange-500",
      url: "https://metamask.io"
    },
    {
      name: "TokenPocket",
      icon: "",
      bgColor: "bg-blue-500",
      url: "https://www.tokenpocket.pro",
      customContent: "TP"
    },
    {
      name: "CoinBase",
      icon: "fab fa-bitcoin",
      bgColor: "bg-blue-600",
      url: "https://www.coinbase.com"
    },
    {
      name: "AML Bot",
      icon: "fas fa-robot",
      bgColor: "bg-purple-500",
      url: "#aml"
    },
    {
      name: "ChainLink",
      icon: "fas fa-link",
      bgColor: "bg-blue-700",
      url: "https://chain.link"
    }
  ];

  const telegramLinks = [
    {
      name: "Telegram Groups",
      description: "Join our community discussions",
      icon: "fab fa-telegram",
      bgColor: "bg-blue-500",
      url: "https://t.me/BitNestGroups"
    },
    {
      name: "Telegram News",
      description: "Get latest updates and announcements",
      icon: "fab fa-telegram",
      bgColor: "bg-green-500",
      url: "https://t.me/BitNestNews"
    }
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Technical Integrations</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
          {integrations.map((integration, index) => (
            <a
              key={index}
              href={integration.url}
              target={integration.url.startsWith('http') ? "_blank" : undefined}
              rel={integration.url.startsWith('http') ? "noopener noreferrer" : undefined}
              className="group bg-bitnest-surface rounded-2xl p-6 hover:bg-bitnest-primary/10 transition-all duration-300 transform hover:scale-105"
            >
              <div className={`w-12 h-12 ${integration.bgColor} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                {integration.customContent ? (
                  <span className="text-white font-bold">{integration.customContent}</span>
                ) : (
                  <i className={`${integration.icon} text-white text-xl`}></i>
                )}
              </div>
              <div className="text-center">
                <div className="font-semibold text-gray-300 group-hover:text-bitnest-primary transition-colors">
                  {integration.name}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Telegram Groups */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {telegramLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-4 bg-bitnest-surface rounded-2xl p-6 hover:bg-bitnest-primary/10 transition-all duration-300"
            >
              <div className={`w-12 h-12 ${link.bgColor} rounded-full flex items-center justify-center`}>
                <i className={`${link.icon} text-white text-xl`}></i>
              </div>
              <div>
                <div className="font-semibold text-white">{link.name}</div>
                <div className="text-gray-400 text-sm">{link.description}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
