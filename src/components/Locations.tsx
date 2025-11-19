import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "./ui/button";

const branches = [
  {
    name: "NORSU Branch",
    address: "Kagawasan Ave, near Negros Oriental State University, Dumaguete City",
    phone: "+63 935 123 4567",
    hours: "Mon-Sat: 7:00 AM - 8:00 PM",
    coordinates: { lat: 9.3167, lng: 123.3083 },
    landmark: "Near Negros Oriental State University Main Campus",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
    borderColor: "border-blue-300"
  },
  {
    name: "Silliman Branch",
    address: "Hibbard Ave, near Silliman University, Dumaguete City",
    phone: "+63 935 234 5678",
    hours: "Mon-Sat: 7:00 AM - 9:00 PM",
    coordinates: { lat: 9.3147, lng: 123.3089 },
    landmark: "Near Silliman University Main Gate",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
    borderColor: "border-purple-300"
  },
  {
    name: "Downtown Branch",
    address: "Rizal Boulevard, Downtown Area, Dumaguete City",
    phone: "+63 935 345 6789",
    hours: "Mon-Sat: 8:00 AM - 10:00 PM, Sun: 9:00 AM - 6:00 PM",
    coordinates: { lat: 9.3089, lng: 123.3086 },
    landmark: "Near Rizal Boulevard and Downtown Shopping Area",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
    borderColor: "border-green-300"
  }
];

export function Locations() {
  return (
    <section id="locations" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Our Branches
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Visit any of our convenient locations in Dumaguete City
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Map */}
          <div className="order-2 lg:order-1">
            <Card className="h-full overflow-hidden">
              <CardContent className="p-0 h-full min-h-[400px]">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=123.29%2C9.30%2C123.32%2C9.32&layer=mapnik&marker=9.3108%2C123.3068"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  loading="lazy"
                  title="Schoolman Copy Center Branches Map"
                ></iframe>
                <div className="p-4 bg-white border-t">
                  <p className="text-xs text-gray-600 text-center">
                    Dumaguete City, Negros Oriental, Philippines
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Branch List */}
          <div className="order-1 lg:order-2 space-y-4">
            {branches.map((branch, index) => {
              return (
                <Card key={index} className={`${branch.bgColor} border-2 ${branch.borderColor} hover:shadow-xl transition-all hover:-translate-y-1`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2 text-gray-900">
                          <div className={`p-2 bg-gradient-to-br ${branch.color} rounded-lg shadow-md`}>
                            <MapPin className="h-5 w-5 text-white" />
                          </div>
                          {branch.name}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          {branch.landmark}
                        </CardDescription>
                      </div>
                      <span className={`bg-gradient-to-r ${branch.color} text-white text-xs px-3 py-1 rounded-full shadow-sm`}>
                        Branch {index + 1}
                      </span>
                    </div>
                  </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-gray-400 flex-shrink-0" />
                    <a href={`tel:${branch.phone}`} className="text-blue-600 hover:underline">
                      {branch.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-600">{branch.hours}</span>
                  </div>
                  <div className="pt-2">
                    <Button 
                      className={`w-full bg-gradient-to-r ${branch.color} hover:opacity-90 text-white shadow-md`}
                      onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${branch.coordinates.lat},${branch.coordinates.lng}`, '_blank')}
                    >
                      Get Directions
                    </Button>
                  </div>
                </CardContent>
              </Card>
              );
            })}
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="text-center hover:shadow-lg transition-all bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 hover:border-blue-300 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-4 shadow-lg">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-gray-900">3 Convenient Locations</h3>
              <p className="text-sm text-gray-600">
                Strategically located near major schools and downtown in Dumaguete
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-all bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 hover:border-purple-300 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4 shadow-lg">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-gray-900">Extended Hours</h3>
              <p className="text-sm text-gray-600">
                Open early to late to serve your printing needs
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-all bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 hover:border-green-300 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-4 shadow-lg">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-gray-900">Call Ahead</h3>
              <p className="text-sm text-gray-600">
                Contact us to check availability or place advance orders
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}