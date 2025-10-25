import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Check } from "lucide-react";
import heroImage from "@assets/generated_images/RVC_foam_structure_closeup_c210d750.png";
import { useEffect, useState } from "react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div 
        className="absolute inset-0 z-0 opacity-0 animate-in fade-in duration-1000"
        style={{
          backgroundImage: `linear-gradient(to right, hsl(var(--background)) 0%, hsl(var(--background) / 0.98) 35%, hsl(var(--background) / 0.85) 60%, hsl(var(--background) / 0.6) 100%), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          animationDelay: '200ms',
          animationFillMode: 'forwards'
        }}
      />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full py-24">
        <div className="max-w-3xl space-y-8">
          <div className={isVisible ? 'opacity-100 translate-y-0 transition-all duration-1000' : 'opacity-0 translate-y-4 transition-all duration-1000'}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Check className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Advanced Material Technology</span>
            </div>
          </div>

          <h1 
            className={isVisible ? 'text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight opacity-100 translate-y-0 transition-all duration-1000 delay-100' : 'text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight opacity-0 translate-y-4 transition-all duration-1000 delay-100'}
            data-testid="text-hero-title"
          >
            Power of{" "}
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Carbon Foam
            </span>
          </h1>
          
          <p 
            className={isVisible ? 'text-lg md:text-xl text-muted-foreground leading-relaxed opacity-100 translate-y-0 transition-all duration-1000 delay-200' : 'text-lg md:text-xl text-muted-foreground leading-relaxed opacity-0 translate-y-4 transition-all duration-1000 delay-200'}
            data-testid="text-hero-description"
          >
            Ultra-lightweight reticulated vitreous carbon engineered for peak performance in extreme 
            conditions. With 97% porosity and exceptional thermal stability, RVC Foam delivers 
            unmatched efficiency across aerospace, energy, and defense applications.
          </p>

          <div className={isVisible ? 'flex flex-wrap gap-4 opacity-100 translate-y-0 transition-all duration-1000 delay-300' : 'flex flex-wrap gap-4 opacity-0 translate-y-4 transition-all duration-1000 delay-300'}>
            <Button 
              size="lg" 
              onClick={() => scrollToSection("contact")}
              className="group"
              data-testid="button-hero-primary"
            >
              Request Sample 
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection("specifications")}
              className="group"
              data-testid="button-hero-secondary"
            >
              <Download className="mr-2 w-4 h-4 transition-transform group-hover:translate-y-0.5" /> 
              Technical Specs
            </Button>
          </div>

          <div className={isVisible ? 'grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 opacity-100 translate-y-0 transition-all duration-1000 delay-500' : 'grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 opacity-0 translate-y-4 transition-all duration-1000 delay-500'}>
            <div data-testid="stat-porosity" className="group">
              <div className="font-mono text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent">97%</div>
              <div className="text-sm text-muted-foreground mt-1">Void Volume</div>
            </div>
            <div data-testid="stat-temp-air" className="group">
              <div className="font-mono text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent">600°C</div>
              <div className="text-sm text-muted-foreground mt-1">Max Temp (Air)</div>
            </div>
            <div data-testid="stat-temp-inert" className="group">
              <div className="font-mono text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent">3000°C</div>
              <div className="text-sm text-muted-foreground mt-1">Max Temp (Inert)</div>
            </div>
            <div data-testid="stat-weight" className="group">
              <div className="font-mono text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent">Ultra</div>
              <div className="text-sm text-muted-foreground mt-1">Lightweight</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <button 
          onClick={() => scrollToSection("about")}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="text-xs uppercase tracking-wider">Scroll Down</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
}
