import { Card } from "@/components/ui/card"

export function Integrations() {
  const integrations = [{ name: "WooCommerce" }, { name: "Shopify" }, { name: "YouCan" }, { name: "REST API" }]

  return (
    <section className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Integrations</h2>
          <p className="text-lg text-muted-foreground">Connect with your favorite e-commerce platform</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {integrations.map((integration, index) => (
            <Card
              key={index}
              className="p-8 bg-card border-border flex items-center justify-center min-h-24 hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="text-center">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-2 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                  <span className="text-sm font-semibold text-primary">{integration.name[0]}</span>
                </div>
                <p className="font-medium text-sm">{integration.name}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
