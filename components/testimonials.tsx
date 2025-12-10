import { Card } from "@/components/ui/card"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "E-commerce Manager",
      company: "Fashion Retail Co.",
      quote:
        "Teqa Connect reduced our return rate by 35% in the first month. It's been a game-changer for our business.",
      image: "/stylized-user-avatar.png",
    },
    {
      name: "Ahmed Hassan",
      role: "Operations Director",
      company: "Electronics Store",
      quote: "The AI scoring is incredibly accurate. We've saved thousands by avoiding high-risk orders.",
      image: "/user-avatar-2.jpg",
    },
    {
      name: "Maria Garcia",
      role: "Store Owner",
      company: "MariaShop",
      quote: "Simple to set up, easy to use, and the results speak for themselves. Highly recommended!",
      image: "/user-avatar-3.jpg",
    },
  ]

  return (
    <section className="py-20 sm:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">What Merchants Say</h2>
          <p className="text-lg text-muted-foreground">
            Join hundreds of e-commerce businesses already saving money with Teqa Connect
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 bg-background border-border">
              <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
