import { Card, CardContent } from "@/components/ui/card";
import { Grid3x3, Flame, Zap, Shield, Wrench, Droplet } from "lucide-react";

const features = [
  {
    icon: Grid3x3,
    title: "High Surface Area",
    description: "Open pore structure enables efficient fluid/gas flow, excellent for filtration and catalysis.",
  },
  {
    icon: Shield,
    title: "Chemical Inertness",
    description: "Glassy carbon resists acids, bases, and solvents—even at elevated temperatures.",
  },
  {
    icon: Flame,
    title: "Thermal Robustness",
    description: "Stable up to 600°C in air, 3000°C in inert atmospheres.",
  },
  {
    icon: Zap,
    title: "Electrical Conductivity",
    description: "Ideal for electrochemical applications like electrodes, super-capacitors, and fuel cells.",
  },
  {
    icon: Wrench,
    title: "Machinability",
    description: "Available in panels, rods, tubes; shapeable for custom tooling and sandwich panel cores.",
  },
  {
    icon: Droplet,
    title: "Superior Permeability",
    description: "97% void volume ensures unmatched fluid flow and gas permeation.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-features-title">
            Advantages & Features
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            RVC Foam combines exceptional properties that make it the material of choice for demanding applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid={`text-feature-title-${index}`}>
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
