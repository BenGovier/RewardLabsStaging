import Link from "next/link"
import { ArrowRight, CheckCircle, Zap, TrendingUp, Target } from "lucide-react"
import { MarketingNav } from "@/components/marketing/MarketingNav"

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-white">
      <MarketingNav />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-black text-[#111827] mb-6">Solutions Hub</h1>
            <p className="text-xl text-[#374151] max-w-3xl mx-auto mb-12">
              Discover how Reward Labs can help your business grow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {/* Lead Capture */}
            <Link
              href="/solutions/lead-capture"
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#009FFD] to-[#007ACC] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#111827] mb-4">Lead Capture</h3>
              <p className="text-[#374151] mb-4">
                Collect high-quality leads with engaging prize campaigns that convert visitors into customers.
              </p>
              <div className="flex items-center text-[#009FFD] font-semibold">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            {/* Launch Campaigns */}
            <Link
              href="/solutions/launch-campaigns"
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#2A2A72] to-[#1F1F5C] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#111827] mb-4">Launch Campaigns</h3>
              <p className="text-[#374151] mb-4">
                Set up and launch professional giveaway campaigns in minutes, no coding required.
              </p>
              <div className="flex items-center text-[#2A2A72] font-semibold">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            {/* Reactivate List */}
            <Link
              href="/solutions/reactivate-list"
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFAF40] to-[#FF9500] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#111827] mb-4">Reactivate Your List</h3>
              <p className="text-[#374151] mb-4">
                Re-engage dormant subscribers and boost your email marketing performance.
              </p>
              <div className="flex items-center text-[#FFAF40] font-semibold">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </Link>

            {/* Popups & Widgets */}
            <Link
              href="/solutions/popups-widgets"
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#009FFD] to-[#007ACC] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#111827] mb-4">Popups & Widgets</h3>
              <p className="text-[#374151] mb-4">
                Embed giveaways anywhere on your site with customizable widgets and popups.
              </p>
              <div className="flex items-center text-[#009FFD] font-semibold">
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
