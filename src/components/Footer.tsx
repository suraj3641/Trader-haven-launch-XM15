import { Facebook, Twitter, Linkedin, Youtube } from "lucide-react";

const footerSections = {
  "About": [
    "Who is XM Group?",
    "Careers", 
    "Regulation",
    "Legal Documents",
    "XM Awards",
    "CSR"
  ],
  "Trading": [
    "Account Types",
    "Forex",
    "Cryptocurrencies", 
    "Commodities",
    "Indices",
    "Metals",
    "Energies",
    "Shares"
  ],
  "Resources": [
    "Learning Center",
    "Live Education",
    "Analytical Tools",
    "Economic Calendar", 
    "Forex Calculators"
  ],
  "Support": [
    "Contact Us",
    "Help Center"
  ]
};

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-trading-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerSections).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {section}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-trading-muted hover:text-trading-blue transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-trading-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-trading-muted">
              Copyright © XM 2025
            </div>
            
            {/* Social media icons */}
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-trading-muted hover:text-trading-blue transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-trading-muted hover:text-trading-blue transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-trading-muted hover:text-trading-blue transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-trading-muted hover:text-trading-blue transition-colors duration-200"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};