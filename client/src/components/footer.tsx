import { Link } from "wouter";

export default function Footer() {
  const footerSections = [
    {
      title: "Ecology",
      color: "text-bitnest-secondary",
      links: [
        { name: "Loop", href: "/ecosystem#loop" },
        { name: "SavingBox", href: "/ecosystem#savings" },
        { name: "Lease()", href: "/ecosystem#lease" },
        { name: "Wallet", href: "/ecosystem#wallet" }
      ]
    },
    {
      title: "Community",
      color: "text-bitnest-secondary",
      links: [
        { name: "Join Community", href: "/community" },
        { name: "Git Book", href: "#gitbook" },
        { name: "Telegram Groups", href: "https://t.me/BitNestGroups", external: true },
        { name: "Telegram News", href: "https://t.me/BitNestNews", external: true }
      ]
    },
    {
      title: "About",
      color: "text-bitnest-secondary",
      links: [
        { name: "Domain", href: "#domain" },
        { name: "Legal Disclaimer", href: "#legal" },
        { name: "Terms of Use", href: "#terms" },
        { name: "Privacy Policy", href: "#privacy" }
      ]
    },
    {
      title: "Support",
      color: "text-bitnest-secondary",
      links: [
        { name: "WhitePaper", href: "#whitepaper" },
        { name: "Security Audit", href: "#security" },
        { name: "Contact", href: "mailto:bitnest.finance@gmail.com", external: true }
      ]
    }
  ];

  return (
    <footer className="bg-bitnest-surface border-t border-bitnest-primary/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h5 className={`${section.color} font-semibold mb-4`}>{section.title}</h5>
              <ul className="space-y-2 text-gray-400">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-bitnest-primary transition-colors"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link href={link.href}>
                        <a className="hover:text-bitnest-primary transition-colors">
                          {link.name}
                        </a>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-bitnest-primary/20 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 BitNest Limited. All rights reserved</p>
          <p className="text-sm mt-2">
            Deposit Wallet: 0xC8924fd9520540945E3Ce8A4b5282bacc380E825
          </p>
        </div>
      </div>
    </footer>
  );
}
