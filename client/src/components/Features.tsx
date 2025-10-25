import { Card, CardContent } from "@/components/ui/card";
import { Grid3x3, Flame, Zap, Shield, Wrench, Droplet } from "lucide-react";

const features = [
  {
    icon: Grid3x3,
    title: "High Surface Area",
    description: "Open pore structure enables efficient fluid/gas flow, excellent for filtration and catalysis.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Shield,
    title: "Chemical Inertness",
    description: "Glassy carbon resists acids, bases, and solvents—even at elevated temperatures.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Flame,
    title: "Thermal Robustness",
    description: "Stable up to 600°C in air, 3000°C in inert atmospheres.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Zap,
    title: "Electrical Conductivity",
    description: "Ideal for electrochemical applications like electrodes, super-capacitors, and fuel cells.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Wrench,
    title: "Machinability",
    description: "Available in panels, rods, tubes; shapeable for custom tooling and sandwich panel cores.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Droplet,
    title: "Superior Permeability",
    description: "97% void volume ensures unmatched fluid flow and gas permeation.",
    color: "from-cyan-500 to-blue-500"
  },
];

export function Features() {
  return (
    <section id="features" className="py-32 bg-gradient-to-b from-background via-card/30 to-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-features-title">
            Exceptional{" "}
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Properties
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            RVC Foam combines unique characteristics that make it the material of choice for the most demanding applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover-elevate border-2 transition-all duration-300 hover:shadow-2xl hover:border-primary/50" 
              data-testid={`card-feature-${index}`}
            >
              <CardContent className="p-8">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-desc-${index}`}>
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
