import { Link } from "wouter";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-bitnest-dark/95 backdrop-blur-md border-b border-bitnest-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-r from-bitnest-primary to-bitnest-secondary rounded-lg flex items-center justify-center">
                <i className="fas fa-bolt text-white text-sm"></i>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-bitnest-primary to-bitnest-secondary bg-clip-text text-transparent">
                BitNest
              </span>
              {/* Verification Badge */}
              <div className="flex items-center space-x-1 bg-bitnest-accent/20 px-2 py-1 rounded-full">
                <i className="fas fa-shield-check text-bitnest-accent text-xs"></i>
                <span className="text-bitnest-accent text-xs font-medium">Verified</span>
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-6">
            <Link href="/">
              <a className="text-gray-300 hover:text-bitnest-primary transition-colors">Dashboard</a>
            </Link>
            <Link href="/ecosystem">
              <a className="text-gray-300 hover:text-bitnest-primary transition-colors">Ecosystem</a>
            </Link>
            <Link href="/calculator">
              <a className="text-gray-300 hover:text-bitnest-primary transition-colors">ROI Calculator</a>
            </Link>
            <Link href="/admin">
              <a className="text-gray-300 hover:text-bitnest-primary transition-colors">Admin</a>
            </Link>
          </nav>

          {/* Connect Button */}
          <button className="bg-gradient-to-r from-bitnest-primary to-bitnest-secondary px-6 py-2 rounded-full font-semibold text-black hover:shadow-lg hover:shadow-bitnest-primary/25 transition-all duration-300 animate-pulse-green">
            <i className="fas fa-wallet mr-2"></i>Connect Wallet
          </button>
        </div>
      </div>
    </header>
  );
}
