export function Benefits() {
  return (
    <section className="py-20 sm:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose Teqa Connect</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Reduce Shipping Losses</h3>
              <p className="text-muted-foreground">
                Minimize financial impact from returns and chargebacks with data-driven decisions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Avoid Abusive Clients</h3>
              <p className="text-muted-foreground">Identify and prevent return abusers before they cost you money.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Higher Delivery Success Rate</h3>
              <p className="text-muted-foreground">
                Ship only to customers most likely to accept and keep their orders.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Accept Only Trusted Buyers</h3>
              <p className="text-muted-foreground">Build a customer base of reliable, profitable buyers.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Automated Scoring System</h3>
              <p className="text-muted-foreground">
                No manual review needed—let AI handle customer qualification 24/7.
              </p>
            </div>
          </div>
          <div className="relative h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center">
            <img
              src="/benefits-analytics.jpg"
              alt="Benefits and Analytics"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
