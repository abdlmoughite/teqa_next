import { Card } from "@/components/ui/card"

export function Features() {
  const features = [
    {
      title: "AI Scoring Engine",
      description: "Machine learning-powered customer scoring based on real delivery and return data.",
    },
    {
      title: "Return Behavior Tracking",
      description: "Monitor and analyze customer return patterns to identify risk factors.",
    },
    {
      title: "Fraud Detection Tools",
      description: "Advanced algorithms to detect suspicious ordering patterns and prevent fraud.",
    },
    {
      title: "Merchant Dashboard",
      description: "Intuitive dashboard with real-time insights and actionable analytics.",
    },
    {
      title: "API & Integrations",
      description: "Seamless integration with your existing e-commerce platform via REST API.",
    },
    {
      title: "Real-time Notifications",
      description: "Instant alerts for high-risk orders and suspicious customer behavior.",
    },
  ]

  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powerful Features</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to reduce returns and optimize your shipping decisions
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 bg-card border-border hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
