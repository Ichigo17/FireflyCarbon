import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Battery, Filter, Thermometer, Box, Shield as ShieldIcon, ArrowRight } from "lucide-react";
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
    description: "Battery and super-capacitor electrodes, fuel cell supports—leveraging RVC's high surface area and conductivity for next-generation energy solutions.",
    image: energyStorage,
    gradient: "from-blue-600 to-cyan-600"
  },
  {
    category: "Filtration",
    icon: Filter,
    title: "Filtration & Catalyst Substrates",
    description: "High-temperature gas filtration, molten metal filtration, and catalytic carriers engineered for the harshest environments.",
    image: filtration,
    gradient: "from-purple-600 to-pink-600"
  },
  {
    category: "Thermal",
    icon: Thermometer,
    title: "Thermal Management & Insulation",
    description: "Aerospace insulation, thermal shock shields, furnace tooling, and cryogenic panels designed for extreme temperature control.",
    image: thermal,
    gradient: "from-orange-600 to-red-600"
  },
  {
    category: "Structural",
    icon: Box,
    title: "Structural Lightweight Components",
    description: "Sandwich panel cores and composite tooling that maximize stiffness-to-weight efficiency in critical applications.",
    image: thermal,
    gradient: "from-green-600 to-emerald-600"
  },
  {
    category: "Defense",
    icon: ShieldIcon,
    title: "Defense & Stealth Technologies",
    description: "Advanced radar-absorbing panels, blast-mitigation composites, and ablation surfaces for military and aerospace applications.",
    image: defense,
    gradient: "from-slate-600 to-zinc-600"
  },
];

export function Applications() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const categories = ["All", "Electrochemical", "Filtration", "Thermal", "Structural", "Defense"];

  const filteredApplications = activeFilter === "All" 
    ? applications 
    : applications.filter(app => app.category === activeFilter);

  return (
    <section id="applications" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-applications-title">
            Industry{" "}
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Applications
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            RVC Foam serves critical roles across diverse industries, from advanced energy systems to aerospace engineering.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={activeFilter === category ? "default" : "outline"}
              className="cursor-pointer px-6 py-2.5 text-sm font-medium transition-all hover:scale-105"
              onClick={() => setActiveFilter(category)}
              data-testid={`badge-filter-${category.toLowerCase()}`}
            >
              {category}
            </Badge>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredApplications.map((app, index) => (
            <Card 
              key={index} 
              className="group overflow-hidden border-2 hover:shadow-2xl transition-all duration-500 hover:border-primary/50" 
              data-testid={`card-application-${index}`}
            >
              <div className="aspect-video relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
                <img 
                  src={app.image} 
                  alt={app.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-testid={`img-application-${index}`}
                />
                <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${app.gradient} flex items-center justify-center shadow-lg`}>
                  <app.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors" data-testid={`text-application-title-${index}`}>
                  {app.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6" data-testid={`text-application-desc-${index}`}>
                  {app.description}
                </p>
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
