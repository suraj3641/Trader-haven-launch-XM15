import { useState } from "react";
import { ChevronDown, Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const megaMenuData = {
  trading: {
    "WHY TRADE WITH US": [
      "Our Key Advantages",
      "Execution Policy", 
      "Margin and Leverage"
    ],
    "ACCOUNTS": ["Account Types"],
    "MARKETS": [
      "Forex Trading",
      "Cryptocurrencies",
      "Stock Derivatives",
      "Turbo Stocks",
      "Commodities",
      "Equity Indices",
      "Precious Metals",
      "Energies",
      "Shares",
      "Thematic Indices"
    ],
    "PLATFORMS": [
      "MT4 Platform",
      "MT5 Platform",
      "XM App",
      "APK"
    ]
  },
  discover: {
    "OUR OFFERING": [
      "XM Copy Trading",
      "XM Competitions",
      "XM Traders Club"
    ],
    "EDUCATION": [
      "Learning Center",
      "Live Education"
    ],
    "TRADING TOOLS": [
      "News and Analysis",
      "Analytical Tools",
      "Economic Calendar",
      "Forex Calculators"
    ]
  },
  promotions: {
    content: {
      title: "Deposit Bonus",
      text: "Boost your trading power and explore new opportunities with year-round bonuses designed to work for you. Bonus credited in your account base currency.",
      cta: "Claim Now"
    }
  },
  company: {
    "ABOUT XM": [
      "Who is XM Group?",
      "Careers",
      "Regulation",
      "Legal Documents",
      "XM Awards",
      "CSR"
    ],
    "SUPPORT": [
      "Contact Us",
      "Help Center"
    ]
  }
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMobile = () => setIsOpen(!isOpen);
  
  const handleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-trading-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-foreground">
              <span className="text-trading-blue">XM</span>
              <span className="text-sm ml-2 text-trading-muted">15 Years</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Trading */}
            <div className="relative group">
              <button 
                className="flex items-center text-foreground hover:text-trading-blue transition-colors"
                onMouseEnter={() => setActiveDropdown('trading')}
              >
                Trading <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {activeDropdown === 'trading' && (
                <div 
                  className="absolute top-full left-0 w-screen max-w-4xl bg-card border border-trading-border shadow-card rounded-lg mt-2 p-8"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <div className="grid grid-cols-4 gap-8">
                    {Object.entries(megaMenuData.trading).map(([category, items]) => (
                      <div key={category}>
                        <h3 className="font-semibold text-sm text-trading-blue mb-3">{category}</h3>
                        <ul className="space-y-2">
                          {items.map((item) => (
                            <li key={item}>
                              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                {item}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Discover */}
            <div className="relative group">
              <button 
                className="flex items-center text-foreground hover:text-trading-blue transition-colors"
                onMouseEnter={() => setActiveDropdown('discover')}
              >
                Discover <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {activeDropdown === 'discover' && (
                <div 
                  className="absolute top-full left-0 w-screen max-w-3xl bg-card border border-trading-border shadow-card rounded-lg mt-2 p-8"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <div className="grid grid-cols-3 gap-8">
                    {Object.entries(megaMenuData.discover).map(([category, items]) => (
                      <div key={category}>
                        <h3 className="font-semibold text-sm text-trading-blue mb-3">{category}</h3>
                        <ul className="space-y-2">
                          {items.map((item) => (
                            <li key={item}>
                              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                {item}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Promotions */}
            <div className="relative group">
              <button 
                className="flex items-center text-foreground hover:text-trading-blue transition-colors"
                onMouseEnter={() => setActiveDropdown('promotions')}
              >
                Promotions <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {activeDropdown === 'promotions' && (
                <div 
                  className="absolute top-full left-0 w-80 bg-card border border-trading-border shadow-card rounded-lg mt-2 p-6"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <div className="bg-gradient-to-r from-trading-blue/10 to-trading-teal/10 p-4 rounded-lg border border-trading-border">
                    <h3 className="font-semibold text-trading-blue mb-2">
                      {megaMenuData.promotions.content.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {megaMenuData.promotions.content.text}
                    </p>
                    <Button variant="trading" size="sm">
                      {megaMenuData.promotions.content.cta}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Company */}
            <div className="relative group">
              <button 
                className="flex items-center text-foreground hover:text-trading-blue transition-colors"
                onMouseEnter={() => setActiveDropdown('company')}
              >
                Company <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {activeDropdown === 'company' && (
                <div 
                  className="absolute top-full left-0 w-96 bg-card border border-trading-border shadow-card rounded-lg mt-2 p-8"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <div className="grid grid-cols-2 gap-8">
                    {Object.entries(megaMenuData.company).map(([category, items]) => (
                      <div key={category}>
                        <h3 className="font-semibold text-sm text-trading-blue mb-3">{category}</h3>
                        <ul className="space-y-2">
                          {items.map((item) => (
                            <li key={item}>
                              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                {item}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right side items */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="#" className="text-trading-blue hover:text-trading-teal transition-colors">
              Partnership
            </a>
            
            <div className="flex items-center space-x-1 text-foreground">
              <Globe className="h-4 w-4" />
              <span className="text-sm">English</span>
              <ChevronDown className="h-3 w-3" />
            </div>
            
            <a href="#" className="text-foreground hover:text-trading-blue transition-colors">
              Login
            </a>
            
            <Button variant="secondary" size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobile}
              className="text-foreground hover:text-trading-blue"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card border-t border-trading-border">
              <div className="space-y-4 p-4">
                <a href="#" className="block text-foreground hover:text-trading-blue">Trading</a>
                <a href="#" className="block text-foreground hover:text-trading-blue">Discover</a>
                <a href="#" className="block text-foreground hover:text-trading-blue">Promotions</a>
                <a href="#" className="block text-foreground hover:text-trading-blue">Company</a>
                <hr className="border-trading-border" />
                <a href="#" className="block text-trading-blue hover:text-trading-teal">Partnership</a>
                <a href="#" className="block text-foreground hover:text-trading-blue">Login</a>
                <Button variant="secondary" className="w-full">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};