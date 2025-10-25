import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { WhatIsRVC } from "@/components/WhatIsRVC";
import { Features } from "@/components/Features";
import { Specifications } from "@/components/Specifications";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Link } from "wouter";

export default function Products() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Advanced Material Technology</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6" data-testid="text-products-title">
            RVC Foam{" "}
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Products
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Discover our complete range of Reticulated Vitreous Carbon foam products, 
            engineered for extreme performance across diverse industrial applications.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="group">
              <Download className="mr-2 w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              Download Product Catalog
            </Button>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Request Sample
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <WhatIsRVC />
      <Features />
      <Specifications />
      
      <Footer />
    </div>
  );
}
