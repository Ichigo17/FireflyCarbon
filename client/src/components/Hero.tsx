import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import heroImage from "@assets/generated_images/RVC_foam_structure_closeup_c210d750.png";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, hsl(var(--background)) 0%, hsl(var(--background) / 0.95) 40%, hsl(var(--background) / 0.7) 70%, hsl(var(--background) / 0.4) 100%), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full py-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6" data-testid="text-hero-title">
            Unlock Superior Performance with{" "}
            <span className="text-primary">RVC Foam</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8" data-testid="text-hero-description">
            Discover the next generation of material innovation with Reticulated Vitreous Carbon 
            (RVC) Foam—an advanced, ultra-lightweight carbon structure engineered for peak 
            performance in extreme conditions.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <Button 
              size="lg" 
              onClick={() => scrollToSection("contact")}
              data-testid="button-hero-primary"
            >
              Request Sample <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection("specifications")}
              data-testid="button-hero-secondary"
            >
              <Download className="mr-2 w-4 h-4" /> Download Brochure
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div data-testid="stat-porosity">
              <div className="font-mono text-3xl font-bold text-primary">97%</div>
              <div className="text-sm text-muted-foreground mt-1">Void Volume</div>
            </div>
            <div data-testid="stat-temp-air">
              <div className="font-mono text-3xl font-bold text-primary">600°C</div>
              <div className="text-sm text-muted-foreground mt-1">Max Temp (Air)</div>
            </div>
            <div data-testid="stat-temp-inert">
              <div className="font-mono text-3xl font-bold text-primary">3000°C</div>
              <div className="text-sm text-muted-foreground mt-1">Max Temp (Inert)</div>
            </div>
            <div data-testid="stat-weight">
              <div className="font-mono text-3xl font-bold text-primary">Ultra</div>
              <div className="text-sm text-muted-foreground mt-1">Lightweight</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
