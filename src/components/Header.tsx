import { Printer, Search, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";
import schoolmanLogo from "figma:asset/1fab43fd9f4734516cea90eb74b8ec21b7e857e6.png";

interface HeaderProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export function Header({ onLoginClick, onRegisterClick }: HeaderProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Search through services on the page
    const searchTerm = searchQuery.toLowerCase();
    const services = ['photocopying', 'lamination', 'bookbinding', 'risograph'];
    const matchedService = services.find(s => s.includes(searchTerm));
    
    if (matchedService) {
      // Scroll to services section
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
        // Highlight the service briefly
        setTimeout(() => {
          const serviceCards = document.querySelectorAll('[data-service]');
          serviceCards.forEach(card => {
            if (card.getAttribute('data-service')?.toLowerCase().includes(searchTerm)) {
              card.classList.add('ring-4', 'ring-purple-500');
              setTimeout(() => {
                card.classList.remove('ring-4', 'ring-purple-500');
              }, 2000);
            }
          });
        }, 500);
      }
    } else {
      // Search through the entire page content
      const sections = ['services', 'features', 'pricing', 'locations'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.textContent?.toLowerCase().includes(searchTerm)) {
          element.scrollIntoView({ behavior: 'smooth' });
          break;
        }
      }
    }
    
    setSearchQuery('');
    setShowSearch(false);
    setMobileMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-blue-50 to-purple-50 backdrop-blur">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src={schoolmanLogo} 
              alt="Schoolman Copy Center" 
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
            />
            <span className="text-base sm:text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent whitespace-nowrap">
              Schoolman
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="text-sm text-gray-700 hover:text-blue-600 transition-colors font-bold">
              Services
            </a>
            <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="text-sm text-gray-700 hover:text-blue-600 transition-colors font-bold">
              Features
            </a>
            <a href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')} className="text-sm text-gray-700 hover:text-blue-600 transition-colors font-bold">
              Pricing
            </a>
            <a href="#locations" onClick={(e) => handleNavClick(e, '#locations')} className="text-sm text-gray-700 hover:text-blue-600 transition-colors font-bold">
              Locations
            </a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="text-sm text-gray-700 hover:text-blue-600 transition-colors font-bold">
              Contact
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            {showSearch ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 h-9 bg-white"
                  autoFocus
                />
                <Button 
                  type="button"
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowSearch(false)}
                  className="text-gray-500"
                >
                  Cancel
                </Button>
              </form>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowSearch(true)}
                  className="text-gray-700 hover:text-blue-600"
                >
                  <Search className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={onLoginClick}
                  className="text-gray-700 hover:text-blue-600 font-bold"
                >
                  Login
                </Button>
                <Button 
                  onClick={onRegisterClick}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold"
                >
                  Register
                </Button>
              </>
            )}
          </div>

          {/* Mobile Center Icons */}
          <div className="flex md:hidden items-center gap-3 absolute left-1/2 transform -translate-x-1/2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowSearch(!showSearch)}
              className="text-gray-700 hover:text-blue-600 p-2"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile Right Actions */}
          <div className="flex md:hidden items-center gap-1">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onLoginClick}
              className="text-gray-700 hover:text-blue-600 text-xs px-2"
            >
              Login
            </Button>
            <Button 
              size="sm"
              onClick={onRegisterClick}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xs px-2"
            >
              Register
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showSearch && (
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <Input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 h-9 bg-white"
                autoFocus
              />
              <Button 
                type="submit"
                size="sm"
                className="bg-gradient-to-r from-blue-600 to-purple-600"
              >
                Search
              </Button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-purple-100 bg-white shadow-lg">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            <a 
              href="#services" 
              onClick={(e) => handleNavClick(e, '#services')}
              className="text-base text-gray-700 hover:text-blue-600 transition-colors font-bold py-2 border-b border-gray-100"
            >
              Services
            </a>
            <a 
              href="#features" 
              onClick={(e) => handleNavClick(e, '#features')}
              className="text-base text-gray-700 hover:text-blue-600 transition-colors font-bold py-2 border-b border-gray-100"
            >
              Features
            </a>
            <a 
              href="#pricing" 
              onClick={(e) => handleNavClick(e, '#pricing')}
              className="text-base text-gray-700 hover:text-blue-600 transition-colors font-bold py-2 border-b border-gray-100"
            >
              Pricing
            </a>
            <a 
              href="#locations" 
              onClick={(e) => handleNavClick(e, '#locations')}
              className="text-base text-gray-700 hover:text-blue-600 transition-colors font-bold py-2 border-b border-gray-100"
            >
              Locations
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, '#contact')}
              className="text-base text-gray-700 hover:text-blue-600 transition-colors font-bold py-2"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}