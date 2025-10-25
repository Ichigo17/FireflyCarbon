import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Users, Target, Lightbulb, Factory, Globe } from "lucide-react";
import { Link } from "wouter";
import productSamples from "@assets/generated_images/RVC_foam_product_samples_7195fcc8.png";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Award className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">ISO 9001:2008 Certified</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-about-title">
                About{" "}
                <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                  Our Company
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                With an investment of USD 20 million, we operate a state-of-the-art manufacturing 
                facility spanning 48,000 m² in Ahmedabad, Gujarat, India.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Our ISO 9001:2008 certified facility combines cutting-edge technology with rigorous 
                quality control to deliver superior RVC foam products for the world's most demanding applications.
              </p>
            </div>

            <Card className="overflow-hidden border-2 shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-chart-2/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img 
                src={productSamples} 
                alt="Manufacturing Facility" 
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-gradient-to-b from-background via-card/30 to-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                Core Values
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Excellence", desc: "Commitment to the highest quality standards in every product", gradient: "from-blue-500 to-cyan-500" },
              { icon: Lightbulb, title: "Innovation", desc: "Continuous advancement in carbon foam technology", gradient: "from-purple-500 to-pink-500" },
              { icon: Users, title: "Partnership", desc: "Collaborative approach to solving customer challenges", gradient: "from-orange-500 to-red-500" },
            ].map((value, index) => (
              <Card key={index} className="border-2 hover-elevate transition-all duration-300 hover:shadow-2xl hover:border-primary/50">
                <CardContent className="p-10 text-center">
                  <div className={`w-20 h-20 mx-auto rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <value.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Manufacturing{" "}
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                Capabilities
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Complete in-house production and quality control capabilities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              { title: "Production & Assembly", items: ["Automated production lines", "Precision assembly operations", "Quality control at every stage", "98% throughput efficiency"] },
              { title: "Testing & Validation", items: ["In-house testing facilities", "Material characterization", "Performance validation", "ISO compliance testing"] },
              { title: "Design & Development", items: ["Custom product design", "Application engineering", "Rapid prototyping", "Material optimization"] },
              { title: "Global Support", items: ["International distribution", "Technical support team", "Application assistance", "After-sales service"] },
            ].map((capability, index) => (
              <Card key={index} className="border-2 hover-elevate">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6">{capability.title}</h3>
                  <ul className="space-y-3">
                    {capability.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 bg-gradient-to-br from-blue-500/10 to-cyan-500/10">
              <CardContent className="p-8 text-center">
                <Factory className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-bold font-mono mb-2">48,000 m²</div>
                <div className="text-muted-foreground">Manufacturing Facility</div>
              </CardContent>
            </Card>
            <Card className="border-2 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
              <CardContent className="p-8 text-center">
                <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-bold font-mono mb-2">ISO 9001</div>
                <div className="text-muted-foreground">Quality Certified</div>
              </CardContent>
            </Card>
            <Card className="border-2 bg-gradient-to-br from-orange-500/10 to-red-500/10">
              <CardContent className="p-8 text-center">
                <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-bold font-mono mb-2">Global</div>
                <div className="text-muted-foreground">Market Reach</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gradient-to-br from-primary/10 to-chart-2/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Partner With Industry Leaders
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Join leading organizations worldwide who trust our RVC foam technology for their critical applications.
          </p>
          <Link href="/contact">
            <Button size="lg">
              Start a Conversation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
