import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Copy, Layers, BookOpen, Palette } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const services = [
  {
    icon: Copy,
    title: "Photocopying",
    description: "High-quality black & white and color photocopying services with fast turnaround times.",
    image: "https://images.unsplash.com/photo-1650094980833-7373de26feb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2NvcGllciUyMHByaW50ZXIlMjBvZmZpY2V8ZW58MXx8fHwxNzYyNjE5MTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["A4 & A3 sizes", "Single & Double-sided", "Bulk discounts"],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-500 to-cyan-500"
  },
  {
    icon: Layers,
    title: "Lamination",
    description: "Protect your documents with professional lamination services in various sizes and finishes.",
    image: "https://images.unsplash.com/photo-1616866179473-32cc45153877?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW1pbmF0aW9uJTIwbWFjaGluZXxlbnwxfHx8fDE3NjI2MTkxODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Glossy & Matte finish", "Multiple sizes", "ID cards & certificates"],
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-purple-500 to-pink-500"
  },
  {
    icon: BookOpen,
    title: "Bookbinding",
    description: "Professional binding services for theses, reports, and educational materials.",
    image: "https://images.unsplash.com/photo-1568057733290-bd651f880cfe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwYmluZGluZ3xlbnwxfHx8fDE3NjI2MTkxODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Spiral binding", "Hardcover binding", "Perfect binding"],
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-green-500 to-emerald-500"
  },
  {
    icon: Palette,
    title: "Risograph",
    description: "Eco-friendly, vibrant printing perfect for posters, zines, and creative projects.",
    image: "https://images.unsplash.com/photo-1581508512961-0e3b9524db40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNvZ3JhcGglMjBwcmludGluZyUyMHByZXNzfGVufDF8fHx8MTc2MjYxOTE4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Multiple color options", "Cost-effective", "Unique aesthetic"],
    color: "from-orange-500 to-red-500",
    bgColor: "bg-gradient-to-br from-orange-500 to-red-500"
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive printing solutions designed for schools, colleges, and educational institutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} data-service={service.title} className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-transparent hover:border-purple-200">
              {/* Colored header with icon and image */}
              <div className={`${service.bgColor} p-6 flex items-center gap-4`}>
                <div className="flex-shrink-0 p-3 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg">
                  <service.icon className="h-8 w-8 text-gray-700" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-white text-xl">{service.title}</CardTitle>
                </div>
              </div>
              
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <ImageWithFallback 
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <CardHeader>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className={`mr-2 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}