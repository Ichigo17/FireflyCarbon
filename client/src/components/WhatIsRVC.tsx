import { Card } from "@/components/ui/card";
import productSamples from "@assets/generated_images/RVC_foam_product_samples_7195fcc8.png";

export function WhatIsRVC() {
  return (
    <section className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-what-title">
              What Is RVC Foam?
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-6" data-testid="text-what-description">
              Reticulated Vitreous Carbon (RVC), also known as carbon foam, is a three-dimensional 
              glassy carbon material with a unique, open-cell skeletal structure. It features ultrahigh 
              internal porosity—typically <span className="font-mono font-semibold text-foreground">97% void volume</span>—and 
              a rigid, reticulated network of ligaments.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
              This open-cell structure offers superior permeability, conductivity, and stability, 
              making it a go-to solution for industries that demand high performance under pressure. 
              From aerospace insulation to energy storage, this material is designed to exceed expectations.
            </p>
          </div>
          
          <Card className="overflow-hidden">
            <img 
              src={productSamples} 
              alt="RVC Foam Product Samples" 
              className="w-full h-auto object-cover"
              data-testid="img-rvc-samples"
            />
          </Card>
        </div>
      </div>
    </section>
  );
}
