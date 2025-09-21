export default function Community() {
  const communityChannels = [
    {
      name: "Telegram Groups",
      description: "Join active discussions about BitNest developments and strategies",
      icon: "fab fa-telegram",
      members: "12,847",
      url: "https://t.me/BitNestGroups",
      color: "bg-blue-500"
    },
    {
      name: "Telegram News",
      description: "Get the latest announcements and updates from the BitNest team",
      icon: "fab fa-telegram",
      members: "8,352",
      url: "https://t.me/BitNestNews",
      color: "bg-green-500"
    },
    {
      name: "Discord Server",
      description: "Real-time chat with the community and voice channels",
      icon: "fab fa-discord",
      members: "5,234",
      url: "#discord",
      color: "bg-purple-500"
    },
    {
      name: "Twitter",
      description: "Follow us for quick updates and community highlights",
      icon: "fab fa-twitter",
      members: "15,678",
      url: "#twitter",
      color: "bg-blue-400"
    }
  ];

  const resources = [
    {
      title: "Git Book",
      description: "Comprehensive documentation and guides",
      icon: "fas fa-book",
      url: "#gitbook"
    },
    {
      title: "White Paper",
      description: "Technical details and project roadmap",
      icon: "fas fa-file-alt",
      url: "#whitepaper"
    },
    {
      title: "Security Audit",
      description: "Independent security assessment reports",
      icon: "fas fa-shield-check",
      url: "#security"
    },
    {
      title: "FAQ",
      description: "Frequently asked questions and answers",
      icon: "fas fa-question-circle",
      url: "#faq"
    }
  ];

  return (
    <div className="py-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">BitNest Community</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join thousands of users in our vibrant community. Share insights, get support, and stay updated with the latest developments.
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-users text-bitnest-primary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">25K+</div>
            <div className="text-gray-400">Community Members</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-comments text-bitnest-secondary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">100K+</div>
            <div className="text-gray-400">Messages Daily</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-globe text-bitnest-accent text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">50+</div>
            <div className="text-gray-400">Countries</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-clock text-bitnest-primary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">24/7</div>
            <div className="text-gray-400">Support</div>
          </div>
        </div>

        {/* Community Channels */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Join Our Channels</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {communityChannels.map((channel, index) => (
              <a
                key={index}
                href={channel.url}
                target={channel.url.startsWith('http') ? "_blank" : undefined}
                rel={channel.url.startsWith('http') ? "noopener noreferrer" : undefined}
                className="group bg-bitnest-surface rounded-3xl p-6 hover:bg-bitnest-primary/5 transition-all duration-300 transform hover:scale-105 border border-bitnest-primary/20 hover:border-bitnest-primary/50"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-16 h-16 ${channel.color} rounded-full flex items-center justify-center`}>
                    <i className={`${channel.icon} text-white text-2xl`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold group-hover:text-bitnest-primary transition-colors">
                      {channel.name}
                    </h3>
                    <div className="text-bitnest-accent font-semibold">
                      {channel.members} members
                    </div>
                  </div>
                  <div className="text-bitnest-primary group-hover:text-bitnest-secondary transition-colors">
                    <i className="fas fa-external-link-alt"></i>
                  </div>
                </div>
                <p className="text-gray-400">{channel.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Community Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                className="group bg-bitnest-surface rounded-2xl p-6 hover:bg-bitnest-primary/5 transition-all duration-300 transform hover:scale-105 text-center"
              >
                <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-bitnest-primary/30">
                  <i className={`${resource.icon} text-bitnest-primary text-xl`}></i>
                </div>
                <h3 className="font-bold mb-2 group-hover:text-bitnest-primary transition-colors">
                  {resource.title}
                </h3>
                <p className="text-gray-400 text-sm">{resource.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="bg-bitnest-surface rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-bitnest-primary">Community Guidelines</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-bitnest-secondary">What We Encourage:</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Helpful discussions about DeFi</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Sharing legitimate opportunities</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Constructive feedback</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Technical questions and answers</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Community support and guidance</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-red-400">What's Not Allowed:</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center"><i className="fas fa-times text-red-400 mr-2"></i> Spam or excessive promotion</li>
                <li className="flex items-center"><i className="fas fa-times text-red-400 mr-2"></i> Scam links or phishing attempts</li>
                <li className="flex items-center"><i className="fas fa-times text-red-400 mr-2"></i> Harassment or toxic behavior</li>
                <li className="flex items-center"><i className="fas fa-times text-red-400 mr-2"></i> Sharing private keys or sensitive info</li>
                <li className="flex items-center"><i className="fas fa-times text-red-400 mr-2"></i> Financial advice without disclaimers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
