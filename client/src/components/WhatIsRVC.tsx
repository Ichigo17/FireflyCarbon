import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import productSamples from "@assets/generated_images/RVC_foam_product_samples_7195fcc8.png";
import { Sparkles } from "lucide-react";

export function WhatIsRVC() {
  return (
    <section id="about" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <Badge variant="outline" className="gap-2">
              <Sparkles className="w-3 h-3" />
              <span>Next-Generation Material</span>
            </Badge>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" data-testid="text-what-title">
              What Is{" "}
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                RVC Foam?
              </span>
            </h2>
            
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-foreground" data-testid="text-what-description">
                Reticulated Vitreous Carbon (RVC) is a three-dimensional glassy carbon material with 
                a unique, open-cell skeletal structure featuring ultrahigh internal porosity.
              </p>
              
              <div className="flex items-start gap-4 p-4 rounded-lg bg-card/50 border">
                <div className="flex-shrink-0 w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                  <span className="font-mono font-bold text-primary text-lg">97%</span>
                </div>
                <div>
                  <div className="font-semibold mb-1">Ultrahigh Porosity</div>
                  <div className="text-sm text-muted-foreground">
                    A rigid, reticulated network of ligaments creating superior permeability and conductivity
                  </div>
                </div>
              </div>
              
              <p className="text-base leading-relaxed text-muted-foreground">
                This revolutionary structure makes RVC the go-to solution for industries demanding 
                high performance under pressure—from aerospace insulation to advanced energy storage systems.
              </p>
            </div>
          </div>
          
          <Card className="overflow-hidden border-2 shadow-xl relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-chart-2/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img 
              src={productSamples} 
              alt="RVC Foam Product Samples" 
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              data-testid="img-rvc-samples"
            />
          </Card>
        </div>
      </div>
    </section>
  );
}
