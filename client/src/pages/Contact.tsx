import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock, Globe, Headphones } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Headphones className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">We're Here to Help</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6" data-testid="text-contact-page-title">
            Get In{" "}
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions about RVC Foam? Our team of experts is ready to assist you with 
            product information, technical specifications, or custom solutions.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="border-2 hover-elevate transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6 shadow-lg">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Email Us</h3>
                <p className="text-sm text-muted-foreground mb-4">For general inquiries and support</p>
                <a href="mailto:info@rvcfoam.com" className="text-primary font-semibold hover:underline">
                  info@rvcfoam.com
                </a>
              </CardContent>
            </Card>

            <Card className="border-2 hover-elevate transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 shadow-lg">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Call Us</h3>
                <p className="text-sm text-muted-foreground mb-4">Mon-Fri, 9:00 AM - 6:00 PM IST</p>
                <a href="tel:+15551234567" className="text-primary font-semibold hover:underline">
                  +1 (555) 123-4567
                </a>
              </CardContent>
            </Card>

            <Card className="border-2 hover-elevate transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-6 shadow-lg">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Visit Us</h3>
                <p className="text-sm text-muted-foreground mb-4">Manufacturing facility location</p>
                <p className="text-primary font-semibold">
                  Ahmedabad, Gujarat, India
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <ContactForm />

      {/* Additional Info */}
      <section className="py-24 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2">
              <CardContent className="p-8">
                <Clock className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span className="font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="font-semibold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="font-semibold">Closed</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-8">
                <Globe className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Global Presence</h3>
                <p className="text-muted-foreground mb-4">
                  While our manufacturing facility is located in India, we serve clients worldwide 
                  with international shipping and technical support.
                </p>
                <div className="text-sm text-muted-foreground">
                  <strong>Key Markets:</strong> North America, Europe, Asia Pacific
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
