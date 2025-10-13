import Link from "next/link"
import { ArrowRight, Store, Briefcase, ShoppingCart, Sparkles } from "lucide-react"
import { MarketingNav } from "@/components/marketing/MarketingNav"

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <MarketingNav />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-black text-[#111827] mb-6">Industries We Serve</h1>
            <p className="text-xl text-[#374151] max-w-3xl mx-auto mb-12">Tailored solutions for your industry</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {/* E-commerce */}
            <Link
              href="/industries/ecommerce"
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#009FFD] to-[#007ACC] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">E-commerce</h3>
              <p className="text-[#374151] text-sm mb-4">Boost sales and customer retention with engaging giveaways.</p>
              <div className="flex items-center text-[#009FFD] font-semibold text-sm">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            {/* SaaS */}
            <Link
              href="/industries/saas"
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#2A2A72] to-[#1F1F5C] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">SaaS</h3>
              <p className="text-[#374151] text-sm mb-4">
                Grow your subscriber base and reduce churn with targeted campaigns.
              </p>
              <div className="flex items-center text-[#2A2A72] font-semibold text-sm">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            {/* Local Business */}
            <Link
              href="/industries/local-business"
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFAF40] to-[#FF9500] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Store className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">Local Business</h3>
              <p className="text-[#374151] text-sm mb-4">Drive foot traffic and build a loyal local customer base.</p>
              <div className="flex items-center text-[#FFAF40] font-semibold text-sm">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            {/* Marketing Agencies */}
            <Link
              href="/industries/marketing-agencies"
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#009FFD] to-[#007ACC] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">Marketing Agencies</h3>
              <p className="text-[#374151] text-sm mb-4">Offer giveaway campaigns as a service to your clients.</p>
              <div className="flex items-center text-[#009FFD] font-semibold text-sm">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#2A2A72] to-[#009FFD] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of businesses using Reward Labs to grow their customer base.
          </p>
          <Link
            href="/register-interest"
            className="inline-flex items-center bg-white text-[#009FFD] hover:bg-gray-100 font-semibold text-lg px-8 py-3 rounded-md shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
