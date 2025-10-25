import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Applications as ApplicationsSection } from "@/components/Applications";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function Applications() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-chart-2/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-2/10 border border-chart-2/20 mb-6">
            <Sparkles className="w-4 h-4 text-chart-2" />
            <span className="text-sm font-medium text-chart-2">Industry Solutions</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6" data-testid="text-applications-page-title">
            Industry{" "}
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Applications
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            From aerospace to energy storage, discover how RVC Foam serves critical roles 
            in the world's most demanding industries.
          </p>
        </div>
      </section>

      <ApplicationsSection />

      {/* Industries Served */}
      <section className="py-32 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Industries We{" "}
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                Serve
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Aerospace & Defense", desc: "Thermal insulation, stealth technology, structural components" },
              { title: "Energy Storage", desc: "Battery electrodes, supercapacitors, fuel cells" },
              { title: "Chemical Processing", desc: "High-temperature filtration, catalyst substrates" },
              { title: "Manufacturing", desc: "Furnace tooling, composite manufacturing aids" },
              { title: "Research & Development", desc: "Material science, electrochemical research" },
              { title: "Environmental", desc: "Gas filtration, emission control systems" },
            ].map((industry, index) => (
              <Card key={index} className="border-2 hover-elevate transition-all duration-300 hover:shadow-xl hover:border-primary/50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-3">{industry.title}</h3>
                  <p className="text-muted-foreground mb-4">{industry.desc}</p>
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-primary group">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gradient-to-br from-primary/10 to-chart-2/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Custom Solutions for Your Industry
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Our team works with you to develop tailored RVC foam solutions for your specific application needs.
          </p>
          <Link href="/contact">
            <Button size="lg">
              Discuss Your Project
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
