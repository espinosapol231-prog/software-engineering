import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Basic",
    price: "$0.05",
    unit: "per page",
    description: "Perfect for occasional printing needs",
    features: [
      "Black & white photocopying",
      "Standard paper quality",
      "Basic lamination",
      "Email support"
    ],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
    borderColor: "border-blue-200"
  },
  {
    name: "Standard",
    price: "$0.15",
    unit: "per page",
    description: "Ideal for regular institutional use",
    features: [
      "Color & B&W photocopying",
      "Premium paper options",
      "Full lamination services",
      "Spiral binding included",
      "Priority email support",
      "10% bulk discount"
    ],
    popular: true,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
    borderColor: "border-purple-300"
  },
  {
    name: "Premium",
    price: "Custom",
    unit: "pricing",
    description: "For large-scale printing operations",
    features: [
      "All Standard features",
      "Risograph printing",
      "Hardcover binding",
      "Dedicated account manager",
      "Same-day service",
      "Up to 25% bulk discount"
    ],
    color: "from-orange-500 to-red-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-red-50",
    borderColor: "border-orange-200"
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-gray-900">Transparent Pricing</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your institution's printing needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.bgColor} ${plan.popular ? 'border-purple-600 border-2 shadow-xl' : `border-2 ${plan.borderColor}`} hover:shadow-2xl hover:-translate-y-1 transition-all`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 rounded-full text-sm shadow-lg">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center pb-8">
                <CardTitle className="mb-2 text-gray-900">{plan.name}</CardTitle>
                <div className="mb-2">
                  <span className="text-gray-900">{plan.price}</span>
                  <span className="text-gray-600"> {plan.unit}</span>
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className={`h-5 w-5 bg-gradient-to-r ${plan.color} bg-clip-text text-transparent flex-shrink-0 mt-0.5`} style={{ WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${plan.popular ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white' : `bg-gradient-to-r ${plan.color} hover:opacity-90 text-white`}`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}