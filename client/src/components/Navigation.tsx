import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useState } from "react";

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={scrollToTop} className="flex items-center gap-2" data-testid="link-home">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">RVC</span>
            </div>
            <span className="font-bold text-lg">Carbon Foam</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection("features")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-nav-features"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection("applications")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-nav-applications"
            >
              Applications
            </button>
            <button 
              onClick={() => scrollToSection("specifications")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-nav-specs"
            >
              Specifications
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-nav-contact"
            >
              Contact
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <Button 
              variant="default"
              className="hidden md:flex"
              onClick={() => scrollToSection("contact")}
              data-testid="button-cta-header"
            >
              Request Sample
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => scrollToSection("features")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left"
                data-testid="button-mobile-features"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection("applications")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left"
                data-testid="button-mobile-applications"
              >
                Applications
              </button>
              <button 
                onClick={() => scrollToSection("specifications")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left"
                data-testid="button-mobile-specs"
              >
                Specifications
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left"
                data-testid="button-mobile-contact"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
