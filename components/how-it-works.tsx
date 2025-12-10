import { Card } from "@/components/ui/card"

export function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Analyze Orders",
      description: "Connect your store and let us analyze customer order history and behavior patterns.",
    },
    {
      number: "2",
      title: "Score Customers",
      description: "Our AI engine calculates a risk score based on delivery and return behavior.",
    },
    {
      number: "3",
      title: "Make Better Decisions",
      description: "Use scores to approve, flag, or reject orders automatically.",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 sm:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground">Simple, automated customer scoring in three steps</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="p-8 h-full bg-background border-border hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="text-lg font-bold text-primary-foreground">{step.number}</span>
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                </div>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-accent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
