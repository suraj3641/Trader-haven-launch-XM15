import { Button } from "@/components/ui/button";

const ChartBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    <svg 
      className="absolute bottom-0 right-0 w-full h-full opacity-30" 
      viewBox="0 0 800 400" 
      fill="none"
    >
      {/* Animated chart lines */}
      <path
        d="M0,350 C100,320 200,280 300,250 C400,220 500,200 600,180 C700,160 750,140 800,120"
        stroke="url(#gradient1)"
        strokeWidth="2"
        fill="none"
        className="animate-chart-flow"
        style={{ animationDelay: '0s' }}
      />
      <path
        d="M0,380 C120,350 220,300 350,270 C450,240 550,220 650,200 C720,185 780,170 800,150"
        stroke="url(#gradient2)"
        strokeWidth="1.5"
        fill="none"
        className="animate-chart-flow"
        style={{ animationDelay: '2s' }}
      />
      <path
        d="M0,320 C80,290 180,250 280,220 C380,190 480,170 580,150 C680,130 740,110 800,90"
        stroke="url(#gradient3)"
        strokeWidth="1"
        fill="none"
        className="animate-chart-flow"
        style={{ animationDelay: '4s' }}
      />
      
      {/* Gradient definitions */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(214 100% 58%)" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(214 100% 58%)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="hsl(180 100% 50%)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(180 100% 50%)" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(180 100% 50%)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="hsl(214 100% 58%)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(214 100% 58%)" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(197 100% 54%)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="hsl(180 100% 50%)" stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Data points */}
      <circle cx="300" cy="250" r="3" fill="hsl(214 100% 58%)" className="animate-pulse" />
      <circle cx="500" cy="200" r="2" fill="hsl(180 100% 50%)" className="animate-pulse" style={{ animationDelay: '1s' }} />
      <circle cx="650" cy="180" r="2.5" fill="hsl(197 100% 54%)" className="animate-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Floating numbers */}
      <text x="320" y="240" fill="hsl(214 100% 58%)" fontSize="12" className="animate-fade-in-up">0.78446</text>
      <text x="520" y="190" fill="hsl(180 100% 50%)" fontSize="12" className="animate-fade-in-up" style={{ animationDelay: '1s' }}>0.74492</text>
      <text x="670" y="170" fill="hsl(197 100% 54%)" fontSize="12" className="animate-fade-in-up" style={{ animationDelay: '2s' }}>1.48592</text>
    </svg>
  </div>
);

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero flex items-center justify-center overflow-hidden pt-16">
      <ChartBackground />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        {/* Trust indicator */}
        <div className="animate-fade-in-up mb-8">
          <p className="text-trading-muted text-lg">
            Trusted by over <span className="text-foreground font-semibold">15 Million Traders</span>
          </p>
        </div>
        
        {/* Main headline */}
        <div className="animate-fade-in-up mb-6" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            The Most Awarded Broker
            <br />
            <span className="text-trading-blue">for a Reason</span>
          </h1>
        </div>
        
        {/* Subtext */}
        <div className="animate-fade-in-up mb-8" style={{ animationDelay: '0.4s' }}>
          <p className="text-xl text-trading-muted max-w-2xl mx-auto leading-relaxed">
            We offer a superior trading environment that puts traders in the best position to profit.
          </p>
        </div>
        
        {/* CTA Section */}
        <div className="animate-fade-in-up space-y-4" style={{ animationDelay: '0.6s' }}>
          <Button 
            variant="trading" 
            size="lg" 
            className="text-lg px-8 py-4 shadow-trading hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Get a 100% Bonus up to $100
          </Button>
          
          <p className="text-sm text-trading-muted">
            *Limited-Time Offer
          </p>
        </div>
      </div>
      
      {/* Background overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background/30" />
    </section>
  );
};