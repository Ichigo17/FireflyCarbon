import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

export function Specifications() {
  return (
    <section id="specifications" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-specs-title">
            Technical Specifications
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Precise engineering specifications for demanding applications.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Material Properties</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-semibold" data-testid="header-property">Property</th>
                    <th className="text-left p-4 font-semibold" data-testid="header-value">Value</th>
                    <th className="text-left p-4 font-semibold" data-testid="header-unit">Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {specifications.map((spec, index) => (
                    <tr key={index} className="border-b last:border-0 hover-elevate" data-testid={`row-spec-${index}`}>
                      <td className="p-4 font-medium" data-testid={`text-spec-property-${index}`}>{spec.property}</td>
                      <td className="p-4 font-mono text-primary" data-testid={`text-spec-value-${index}`}>{spec.value}</td>
                      <td className="p-4 text-muted-foreground text-sm" data-testid={`text-spec-unit-${index}`}>{spec.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="hover-elevate">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-2" data-testid="text-why-title-1">Ultra-Lightweight</h3>
              <p className="text-muted-foreground text-sm">Yet sturdy, with customizable mechanical properties</p>
            </CardContent>
          </Card>
          <Card className="hover-elevate">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-2" data-testid="text-why-title-2">Dual Performance</h3>
              <p className="text-muted-foreground text-sm">Exceptional thermal and electrical characteristics</p>
            </CardContent>
          </Card>
          <Card className="hover-elevate">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-2" data-testid="text-why-title-3">Customizable</h3>
              <p className="text-muted-foreground text-sm">Pore size and shapes ideal for bespoke engineering</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
