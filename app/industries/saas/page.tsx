import Link from "next/link"
import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react"
import { MarketingNav } from "@/components/marketing/MarketingNav"

export default function SaaSPage() {
  return (
    <div className="min-h-screen bg-white">
      <MarketingNav />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-black text-[#111827] mb-6">SaaS Solutions</h1>
            <p className="text-xl text-[#374151] max-w-3xl mx-auto mb-12">
              Grow your subscriber base and reduce churn with targeted giveaway campaigns
            </p>
            <Link
              href="/register-interest"
              className="inline-flex items-center bg-gradient-to-r from-[#FFAF40] to-[#FF9500] hover:from-[#FF9500] hover:to-[#FF8500] text-white font-semibold text-lg px-8 py-3 rounded-md shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#111827] mb-6">Why SaaS Companies Choose Reward Labs</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#009FFD] to-[#007ACC] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-4">Grow Subscribers</h3>
              <p className="text-[#374151]">
                Attract qualified leads and convert them into paying subscribers with compelling prize campaigns.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2A2A72] to-[#1F1F5C] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-4">Reduce Churn</h3>
              <p className="text-[#374151]">
                Keep existing customers engaged and reduce cancellations with monthly giveaways.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFAF40] to-[#FF9500] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-4">Quick Setup</h3>
              <p className="text-[#374151]">
                Launch your first campaign in minutes with no coding or technical setup required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#2A2A72] to-[#009FFD] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-6">Ready to Grow Your SaaS?</h2>
          <p className="text-xl mb-8 opacity-90">Join other successful SaaS companies using Reward Labs.</p>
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
