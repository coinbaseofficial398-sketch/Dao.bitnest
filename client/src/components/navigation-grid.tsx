import { Link } from "wouter";

export default function NavigationGrid() {
  const navigationItems = [
    {
      href: "/team",
      icon: "fas fa-users",
      title: "My Team",
      gradient: true
    },
    {
      href: "/community",
      icon: "fas fa-globe",
      title: "Community",
      image: true
    },
    {
      href: "/earn",
      icon: "fas fa-coins",
      title: "Earn Daily",
      gradient: true
    },
    {
      href: "/partner",
      icon: "fas fa-handshake",
      title: "Partner",
      image: true
    },
    {
      href: "/ecosystem",
      icon: "fas fa-calendar-alt",
      title: "Events Zone",
      image: true
    },
    {
      href: "/calculator",
      icon: "fas fa-exchange-alt",
      title: "Swap",
      gradient: true
    }
  ];

  return (
    <div className="bg-bitnest-surface/50 backdrop-blur-md rounded-3xl p-6 md:p-8 mb-12">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-bitnest-primary to-bitnest-secondary bg-clip-text text-transparent">
          BitNest Zone
        </h3>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {navigationItems.map((item, index) => (
          <Link 
            key={index} 
            href={item.href}
            className="group flex flex-col items-center p-4 rounded-2xl hover:bg-bitnest-primary/10 transition-all duration-300"
          >
            <div className="relative w-16 h-16 mb-3">
              <svg className="w-full h-full" viewBox="0 0 60 60">
                <defs>
                  <linearGradient id={`gradient-${index}`} x1="99.48%" y1="50%" x2="0%" y2="50%">
                    <stop stopColor="#4FE117" offset="0%"/>
                    <stop stopColor="#15E3C4" offset="100%"/>
                  </linearGradient>
                </defs>
                <path 
                  d="M30,2.05 C31.64,2.05 33.28,2.47 34.75,3.32 L50.73,12.55 C52.2,13.39 53.39,14.6 54.21,16.02 C55.03,17.44 55.48,19.08 55.48,20.77 L55.48,39.23 C55.48,42.62 53.67,45.76 50.73,47.45 L34.75,56.68 C33.28,57.53 31.64,57.95 30,57.95 C28.36,57.95 26.72,57.53 25.25,56.68 L9.27,47.45 C7.8,46.61 6.61,45.4 5.79,43.98 C4.97,42.56 4.52,40.92 4.52,39.23 L4.52,20.77 C4.52,19.08 4.97,17.44 5.79,16.02 C6.61,14.6 7.8,13.39 9.27,12.55 L25.25,3.32 C26.72,2.47 28.36,2.05 30,2.05 Z" 
                  stroke={`url(#gradient-${index})`}
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <i className={`${item.icon} text-white text-xl`}></i>
              </div>
            </div>
            <span className="text-white text-sm font-medium text-center group-hover:text-bitnest-primary transition-colors">
              {item.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
