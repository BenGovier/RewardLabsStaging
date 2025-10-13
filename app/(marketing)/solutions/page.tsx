import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MarketingNav } from "@/components/marketing/MarketingNav"

export default function SolutionsPage() {
  const solutions = [
    {
      title: "Lead Capture",
      description: "Capture high-quality leads with engaging prize draws",
      href: "/solutions/lead-capture",
      benefits: ["85% email capture rate", "Qualified leads", "GDPR compliant"],
    },
    {
      title: "Launch Campaigns",
      description: "Launch marketing campaigns that drive engagement",
      href: "/solutions/launch-campaigns",
      benefits: ["Quick setup", "Customizable", "Analytics included"],
    },
    {
      title: "Popups & Widgets",
      description: "Add conversion-optimized popups and widgets to your site",
      href: "/solutions/popups-widgets",
      benefits: ["Easy integration", "Mobile responsive", "Exit intent"],
    },
    {
      title: "Reactivate List",
      description: "Re-engage dormant subscribers with exciting prizes",
      href: "/solutions/reactivate-list",
      benefits: ["15% open rate boost", "List cleaning", "Targeted campaigns"],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <MarketingNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-black text-[#111827] mb-6">Solutions for Every Business</h1>
          <p className="text-xl text-[#374151] max-w-3xl mx-auto">
            Powerful tools to grow your business with prize-based marketing
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {solutions.map((solution) => (
            <Card key={solution.href} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-[#111827] mb-4">{solution.title}</h3>
                <p className="text-[#374151] mb-6">{solution.description}</p>
                <ul className="space-y-3 mb-6">
                  {solution.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center text-[#374151]">
                      <CheckCircle className="w-5 h-5 text-[#FFAF40] mr-3" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Link href={solution.href}>
                  <Button className="w-full bg-[#009FFD] hover:bg-[#007ACC]">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/register-interest">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#FFAF40] to-[#FF9500] hover:from-[#FF9500] hover:to-[#FF8500] text-xl px-12 py-6 h-auto shadow-xl"
            >
              Get Started Today
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
