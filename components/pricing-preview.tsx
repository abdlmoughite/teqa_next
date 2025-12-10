import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function PricingPreview() {
  const plans = [
    {
      name: "Starter",
      price: "$99",
      period: "/month",
      description: "Perfect for new online stores",
      features: ["Up to 1,000 orders/month", "Basic scoring", "Email support"],
    },
    {
      name: "Professional",
      price: "$299",
      period: "/month",
      description: "For growing businesses",
      features: ["Up to 10,000 orders/month", "Advanced scoring & analytics", "Priority support", "API access"],
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large-scale operations",
      features: ["Unlimited orders", "Custom integrations", "Dedicated support", "Advanced reporting"],
    },
  ]

  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground mb-8">Choose the plan that fits your business</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 border-border transition-all ${plan.featured ? "ring-2 ring-primary bg-gradient-to-br from-primary/5 to-accent/5 md:scale-105" : "bg-card"}`}
            >
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground text-sm ml-1">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" variant={plan.featured ? "default" : "outline"}>
                Get Started
              </Button>
            </Card>
          ))}
        </div>
        <div className="text-center">
          <Button variant="outline" className="text-primary bg-transparent">
            View Full Pricing Page →
          </Button>
        </div>
      </div>
    </section>
  )
}
