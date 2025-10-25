import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check, Zap, Shield, Flame, Award } from "lucide-react";
import heroImage from "@assets/generated_images/RVC_foam_structure_closeup_c210d750.png";
import productSamples from "@assets/generated_images/RVC_foam_product_samples_7195fcc8.png";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { useEffect, useState } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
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
                <span className="text-sm font-medium text-primary">ISO 9001:2008 Certified</span>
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
              className={isVisible ? 'text-lg md:text-xl leading-relaxed opacity-100 translate-y-0 transition-all duration-1000 delay-200' : 'text-lg md:text-xl leading-relaxed opacity-0 translate-y-4 transition-all duration-1000 delay-200'}
              data-testid="text-hero-description"
            >
              Reticulated Vitreous Carbon engineered for aerospace, energy storage, and defense. 
              Advanced material technology with 97% porosity and exceptional thermal stability up to 3000°C.
            </p>

            <div className={isVisible ? 'flex flex-wrap gap-4 opacity-100 translate-y-0 transition-all duration-1000 delay-300' : 'flex flex-wrap gap-4 opacity-0 translate-y-4 transition-all duration-1000 delay-300'}>
              <Link href="/products">
                <Button size="lg" className="group" data-testid="button-hero-primary">
                  Explore Products
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" data-testid="button-hero-secondary">
                  Request Sample
                </Button>
              </Link>
            </div>

            <div className={isVisible ? 'grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 opacity-100 translate-y-0 transition-all duration-1000 delay-500' : 'grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 opacity-0 translate-y-4 transition-all duration-1000 delay-500'}>
              <div data-testid="stat-porosity">
                <div className="font-mono text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent">97%</div>
                <div className="text-sm text-muted-foreground mt-1">Porosity</div>
              </div>
              <div data-testid="stat-temp">
                <div className="font-mono text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent">3000°C</div>
                <div className="text-sm text-muted-foreground mt-1">Max Temp</div>
              </div>
              <div data-testid="stat-investment">
                <div className="font-mono text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent">$20M</div>
                <div className="text-sm text-muted-foreground mt-1">Investment</div>
              </div>
              <div data-testid="stat-facility">
                <div className="font-mono text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-chart-2 bg-clip-text text-transparent">48K</div>
                <div className="text-sm text-muted-foreground mt-1">m² Facility</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose RVC Section */}
      <section className="py-32 bg-gradient-to-b from-background via-card/30 to-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                RVC Foam?
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Aerospace-age material technology for the future of advanced manufacturing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Ultra-Lightweight", description: "Yet sturdy with customizable mechanical properties", gradient: "from-yellow-500 to-orange-500" },
              { icon: Shield, title: "Chemical Resistance", description: "Resists acids, bases, and solvents at high temps", gradient: "from-purple-500 to-pink-500" },
              { icon: Flame, title: "Thermal Stability", description: "Stable up to 3000°C in inert atmospheres", gradient: "from-orange-500 to-red-500" },
              { icon: Award, title: "ISO Certified", description: "Quality assured manufacturing processes", gradient: "from-blue-500 to-cyan-500" },
            ].map((item, index) => (
              <Card key={index} className="border-2 hover-elevate transition-all duration-300 hover:shadow-2xl hover:border-primary/50">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Card className="overflow-hidden border-2 shadow-xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-chart-2/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img 
                src={productSamples} 
                alt="RVC Manufacturing" 
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Card>

            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                State-of-the-Art{" "}
                <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                  Manufacturing
                </span>
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="font-mono font-bold text-primary">98%</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Throughput Efficiency</h3>
                    <p className="text-muted-foreground">Industry-leading production efficiency with automated quality control</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Complete Production Cycle</h3>
                    <p className="text-muted-foreground">From raw materials through assembly, formation, and testing</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">In-House Capabilities</h3>
                    <p className="text-muted-foreground">Design, testing, validation, and R&D facilities on-site</p>
                  </div>
                </div>
              </div>

              <Link href="/about">
                <Button size="lg" variant="outline" className="group">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-primary/10 to-chart-2/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Explore RVC Foam?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Discover how our advanced carbon foam technology can transform your applications.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/applications">
              <Button size="lg" data-testid="button-cta-applications">
                View Applications
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" data-testid="button-cta-contact">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
