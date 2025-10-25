import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { WhatIsRVC } from "@/components/WhatIsRVC";
import { Features } from "@/components/Features";
import { Applications } from "@/components/Applications";
import { Specifications } from "@/components/Specifications";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <WhatIsRVC />
      <Features />
      <Applications />
      <Specifications />
      <ContactForm />
      <Footer />
    </div>
  );
}
