import { Printer, Mail, Phone, MapPin } from "lucide-react";
import schoolmanLogo from "figma:asset/1fab43fd9f4734516cea90eb74b8ec21b7e857e6.png";

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img 
                src={schoolmanLogo} 
                alt="Schoolman Copy Center" 
                className="h-10 w-10 object-contain"
              />
              <span className="text-white">Schoolman</span>
            </div>
            <p className="text-sm">
              Professional printing services for educational institutions since 2010.
            </p>
          </div>

          <div>
            <h4 className="text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Photocopying</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Lamination</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Bookbinding</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Risograph</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>info@schoolman.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-blue-400 mt-1 flex-shrink-0" />
                <span>123 Education St, Suite 100<br />School District, ST 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2025 Schoolman Printing System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}