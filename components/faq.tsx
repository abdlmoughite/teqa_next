"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "How does the AI scoring work?",
      answer:
        "Our AI analyzes customer order history, delivery patterns, and return behavior to calculate a risk score. The score helps you decide whether to approve, flag, or reject an order.",
    },
    {
      question: "Can I integrate Teqa Connect with my existing store?",
      answer:
        "Yes! We support WooCommerce, Shopify, YouCan, and any platform via our REST API. Integration typically takes less than 30 minutes.",
    },
    {
      question: "How quickly will I see results?",
      answer:
        "Most merchants see a reduction in return rates within the first month. The AI becomes more accurate as it analyzes more customer data.",
    },
    {
      question: "Is my customer data secure?",
      answer:
        "Absolutely. We use enterprise-grade encryption and comply with all major data protection regulations. Your data is never shared with third parties.",
    },
    {
      question: "What if I don't want to use automatic scoring?",
      answer:
        "You can review scores manually for all orders or just the ones flagged as high-risk. The choice is yours.",
    },
    {
      question: "Do you offer customer support?",
      answer:
        "Yes, all plans include support. Professional and Enterprise plans get priority response times and dedicated support.",
    },
  ]

  return (
    <section id="faq" className="py-20 sm:py-32 bg-secondary">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">Everything you need to know about Teqa Connect</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className="p-6 bg-background border-border cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg flex-1">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary transition-transform flex-shrink-0 ml-4 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              {openIndex === index && <p className="text-muted-foreground mt-4">{faq.answer}</p>}
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="outline" className="text-primary bg-transparent">
            Visit Full FAQ Page →
          </Button>
        </div>
      </div>
    </section>
  )
}
