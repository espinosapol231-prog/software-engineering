import { Clock, Shield, Zap, Users } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const features = [
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Most orders completed within 24 hours. Same-day service available for urgent requests.",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50"
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "Premium materials and equipment ensure professional results every time.",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-purple-50 to-pink-50"
  },
  {
    icon: Zap,
    title: "Easy Online Ordering",
    description: "Upload files, select options, and track your order from anywhere.",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-red-50"
  },
  {
    icon: Users,
    title: "Bulk Discounts",
    description: "Special pricing for schools and institutions with volume requirements.",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-green-50 to-emerald-50"
  }
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-gray-900">Why Choose Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trusted by schools and institutions for reliable, professional printing services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className={`${feature.bgColor} border-2 border-transparent hover:border-purple-200 hover:shadow-xl transition-all hover:-translate-y-1`}>
              <CardContent className="pt-6 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl mb-4 shadow-lg`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}