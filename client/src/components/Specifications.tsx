import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, CheckCircle2 } from "lucide-react";

const specifications = [
  { property: "Porosity", value: "97%", unit: "void volume" },
  { property: "Density", value: "0.03-0.10", unit: "g/cm³" },
  { property: "Max Temperature (Air)", value: "600", unit: "°C" },
  { property: "Max Temperature (Inert)", value: "3000", unit: "°C" },
  { property: "Electrical Conductivity", value: "High", unit: "S/m" },
  { property: "Thermal Conductivity", value: "0.1-0.5", unit: "W/m·K" },
  { property: "Pore Size", value: "100-3000", unit: "μm (customizable)" },
  { property: "Chemical Resistance", value: "Excellent", unit: "acids, bases, solvents" },
];

const benefits = [
  {
    title: "Ultra-Lightweight Design",
    description: "Yet remarkably sturdy, with customizable mechanical properties tailored to your specific requirements.",
    icon: CheckCircle2
  },
  {
    title: "Dual Performance Excellence",
    description: "Exceptional thermal and electrical characteristics in a single advanced material solution.",
    icon: CheckCircle2
  },
  {
    title: "Fully Customizable",
    description: "Adjustable pore size, shapes, and dimensions—engineered precisely for your application needs.",
    icon: CheckCircle2
  },
];

export function Specifications() {
  return (
    <section id="specifications" className="py-32 bg-gradient-to-b from-background via-card/20 to-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-specs-title">
            Technical{" "}
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Specifications
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Precision-engineered specifications for the most demanding applications.
          </p>
          <Button size="lg" variant="outline" className="group">
            <Download className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
            Download Full Datasheet
          </Button>
        </div>

        <Card className="mb-12 border-2 shadow-xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-primary/10 to-chart-2/10 border-b">
            <CardTitle className="text-2xl">Material Properties</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left p-6 font-bold text-lg" data-testid="header-property">Property</th>
                    <th className="text-left p-6 font-bold text-lg" data-testid="header-value">Value</th>
                    <th className="text-left p-6 font-bold text-lg" data-testid="header-unit">Unit / Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {specifications.map((spec, index) => (
                    <tr 
                      key={index} 
                      className="border-b last:border-0 hover-elevate transition-all" 
                      data-testid={`row-spec-${index}`}
                    >
                      <td className="p-6 font-semibold text-base" data-testid={`text-spec-property-${index}`}>
                        {spec.property}
                      </td>
                      <td className="p-6 font-mono text-xl font-bold text-primary" data-testid={`text-spec-value-${index}`}>
                        {spec.value}
                      </td>
                      <td className="p-6 text-muted-foreground" data-testid={`text-spec-unit-${index}`}>
                        {spec.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-2 hover-elevate transition-all duration-300 hover:shadow-xl hover:border-primary/50">
              <CardContent className="p-8">
                <benefit.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-bold text-xl mb-3" data-testid={`text-why-title-${index + 1}`}>
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
