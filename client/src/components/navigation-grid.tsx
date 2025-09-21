import { Link } from "wouter";

export default function NavigationGrid() {
  const navigationItems = [
    {
      href: "/team",
      icon: "fas fa-users",
      title: "My Team",
      description: "Manage your referral network"
    },
    {
      href: "/community",
      icon: "fas fa-comments",
      title: "Community",
      description: "Join discussions and updates"
    },
    {
      href: "/earn",
      icon: "fas fa-coins",
      title: "Earn Daily",
      description: "Daily earning opportunities"
    },
    {
      href: "/partner",
      icon: "fas fa-handshake",
      title: "Partner",
      description: "Partnership programs"
    }
  ];

  return (
    <div className="bg-bitnest-surface/50 backdrop-blur-md rounded-3xl p-8 mb-12">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-3xl font-bold bg-gradient-to-r from-bitnest-primary to-bitnest-secondary bg-clip-text text-transparent">
          BitNest Zone
        </h3>
        <button className="text-bitnest-primary hover:text-bitnest-secondary transition-colors">
          More <i className="fas fa-chevron-down ml-1"></i>
        </button>
      </div>

      {/* Navigation Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {navigationItems.map((item, index) => (
          <Link key={index} href={item.href}>
            <a className="group bg-bitnest-dark/50 p-6 rounded-2xl hover:bg-bitnest-primary/10 transition-all duration-300 transform hover:scale-105 block">
              <div className="w-12 h-12 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-bitnest-primary/25">
                <i className={`${item.icon} text-white text-xl`}></i>
              </div>
              <div className="text-center">
                <div className="font-semibold text-white group-hover:text-bitnest-primary transition-colors mb-1">
                  {item.title}
                </div>
                <div className="text-xs text-gray-400 group-hover:text-gray-300">
                  {item.description}
                </div>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}
