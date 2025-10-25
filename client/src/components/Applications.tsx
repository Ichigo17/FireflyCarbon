import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Battery, Filter, Thermometer, Box, Shield as ShieldIcon } from "lucide-react";
import { useState } from "react";
import energyStorage from "@assets/generated_images/Energy_storage_application_70aaab3c.png";
import filtration from "@assets/generated_images/Filtration_system_application_11c9e026.png";
import thermal from "@assets/generated_images/Aerospace_thermal_management_4b99a5d8.png";
import defense from "@assets/generated_images/Defense_technology_application_1c2b5782.png";

const applications = [
  {
    category: "Electrochemical",
    icon: Battery,
    title: "Electrochemical & Energy Storage",
    description: "Battery and super-capacitor electrodes, fuel cell supports—leveraging RVC's high surface area and conductivity.",
    image: energyStorage,
  },
  {
    category: "Filtration",
    icon: Filter,
    title: "Filtration & Catalyst Substrates",
    description: "Used in high-temperature gas filtration, molten metal filtration, and as catalytic carriers in harsh environments.",
    image: filtration,
  },
  {
    category: "Thermal",
    icon: Thermometer,
    title: "Thermal Management & Insulation",
    description: "Found in aerospace insulation, thermal shock shields, furnace tooling, and cryogenic panels.",
    image: thermal,
  },
  {
    category: "Structural",
    icon: Box,
    title: "Structural Lightweight Components",
    description: "Sandwich panel cores and composite tooling enjoy RVC's stiffness-to-weight efficiency.",
    image: thermal,
  },
  {
    category: "Defense",
    icon: ShieldIcon,
    title: "Defense & Stealth Technologies",
    description: "Employed in radar-absorbing panels, blast-mitigation composites, and ablation surfaces.",
    image: defense,
  },
];

export function Applications() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const categories = ["All", "Electrochemical", "Filtration", "Thermal", "Structural", "Defense"];

  const filteredApplications = activeFilter === "All" 
    ? applications 
    : applications.filter(app => app.category === activeFilter);

  return (
    <section id="applications" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-applications-title">
            Common Applications
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            RVC Foam serves critical roles across diverse industries, from energy to aerospace.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={activeFilter === category ? "default" : "secondary"}
              className="cursor-pointer px-4 py-2 text-sm"
              onClick={() => setActiveFilter(category)}
              data-testid={`badge-filter-${category.toLowerCase()}`}
            >
              {category}
            </Badge>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredApplications.map((app, index) => (
            <Card key={index} className="overflow-hidden hover-elevate" data-testid={`card-application-${index}`}>
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={app.image} 
                  alt={app.title}
                  className="w-full h-full object-cover"
                  data-testid={`img-application-${index}`}
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <app.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold" data-testid={`text-application-title-${index}`}>
                    {app.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-application-desc-${index}`}>
                  {app.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
