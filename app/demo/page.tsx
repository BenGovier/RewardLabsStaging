"use client"

import type React from "react"

import { useState } from "react"
import { MarketingNav } from "@/components/marketing/MarketingNav"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { HelpCircle, Presentation, Eye, FileText, CheckCircle } from "lucide-react"

export default function DemoPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    businessEmail: "",
    numberOfCustomers: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      const response = await fetch("/api/demo-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitSuccess(true)
        setFormData({
          firstName: "",
          lastName: "",
          businessEmail: "",
          numberOfCustomers: "",
          message: "",
        })
      } else {
        const data = await response.json()
        setError(data.error || "Something went wrong")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a3d] via-[#1a1a5e] to-[#2a2a7e]">
      <MarketingNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#a78bfa] text-sm font-semibold uppercase tracking-wide mb-4">
            BOOK A 30 MINUTE CONSULTATION
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Get Your Highly Personalised Demo Configured to
            <br />
            Help You Achieve Your Commercial Goals
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Set up a call with one of our team members to discuss your requirements, request a customised platform
            preview and get a plan tailored to your business needs.
          </p>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Left Column - What to Expect */}
          <Card className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">What to Expect on the Demo:</h2>

            <div className="space-y-6">
              {/* Item 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#7c3aed] rounded-lg flex items-center justify-center">
                    <HelpCircle className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Discovery & Problem Diagnosis</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Our loyalty experts will guide you through discovery to build a picture of the current problems you
                    are facing and the impact this has on your organisation.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#7c3aed] rounded-lg flex items-center justify-center">
                    <Presentation className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Solution Focused Personalised Demo</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Based on the information you give us, we'll customise the platform to show exactly how we can
                    address the issues you are facing.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#7c3aed] rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">See the Benefits First-hand</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Let us demonstrate the vast amount of benefits that come from licensing the Reward Labs platform for
                    your business.
                  </p>
                </div>
              </div>

              {/* Item 4 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#7c3aed] rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Get a Business Case</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    We'll build you a business case from your data set that will help you determine the ROI that a
                    programme could provide.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Right Column - Contact Form */}
          <Card className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Book Your Discovery Call</h2>

            {submitSuccess ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-600 mb-6">
                  We've received your request. Our team will contact you within 24 hours to schedule your personalized
                  demo.
                </p>
                <Button
                  onClick={() => setSubmitSuccess(false)}
                  variant="outline"
                  className="border-[#7c3aed] text-[#7c3aed] hover:bg-[#7c3aed] hover:text-white"
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                    First name<span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="bg-white border-gray-300 focus:border-[#7c3aed] focus:ring-[#7c3aed]"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                    Last name<span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="bg-white border-gray-300 focus:border-[#7c3aed] focus:ring-[#7c3aed]"
                  />
                </div>

                <div>
                  <label htmlFor="businessEmail" className="block text-sm font-medium text-gray-700 mb-1">
                    Business Email<span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="businessEmail"
                    name="businessEmail"
                    type="email"
                    value={formData.businessEmail}
                    onChange={handleChange}
                    required
                    className="bg-white border-gray-300 focus:border-[#7c3aed] focus:ring-[#7c3aed]"
                  />
                </div>

                <div>
                  <label htmlFor="numberOfCustomers" className="block text-sm font-medium text-gray-700 mb-1">
                    Number of Customers<span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="numberOfCustomers"
                    name="numberOfCustomers"
                    value={formData.numberOfCustomers}
                    onChange={handleChange}
                    required
                    placeholder="e.g., 1000-5000"
                    className="bg-white border-gray-300 focus:border-[#7c3aed] focus:ring-[#7c3aed]"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your business needs..."
                    className="bg-white border-gray-300 focus:border-[#7c3aed] focus:ring-[#7c3aed] resize-none"
                  />
                </div>

                <p className="text-xs text-gray-500 leading-relaxed">
                  Reward Labs needs the contact information you provide to us to contact you about our products and
                  services. You may unsubscribe from these communications at any time. For information on how to
                  unsubscribe, as well as our privacy practices and commitment to protecting your privacy, please review
                  our{" "}
                  <a href="/privacy-policy" className="text-[#7c3aed] hover:underline">
                    Privacy Policy
                  </a>
                  .
                </p>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold py-3 text-base"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </form>
            )}
          </Card>
        </div>

        {/* Trusted By Section */}
        <div className="text-center mb-16">
          <p className="text-gray-300 mb-8">Trusted by top brands to get more customers & increase retention.</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-70">
            <div className="w-32 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Brand 1</span>
            </div>
            <div className="w-32 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Brand 2</span>
            </div>
            <div className="w-32 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Brand 3</span>
            </div>
            <div className="w-32 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Brand 4</span>
            </div>
            <div className="w-32 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Brand 5</span>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Here's what the process looks like:</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <Card className="bg-white/95 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-12 h-12 bg-[#7c3aed]/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-[#7c3aed]">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Book a discovery call</h3>
              <p className="text-gray-600 text-sm">Learn how the platform works & get your questions answered.</p>
            </Card>

            {/* Step 2 */}
            <Card className="bg-white/95 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-12 h-12 bg-[#7c3aed]/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-[#7c3aed]">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Get a Live Platform Preview</h3>
              <p className="text-gray-600 text-sm">
                See a demo of the platform, already customised according to your branding & filled with rewards samples.
              </p>
            </Card>

            {/* Step 3 */}
            <Card className="bg-white/95 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-12 h-12 bg-[#7c3aed]/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-[#7c3aed]">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Select a Pricing Plan</h3>
              <p className="text-gray-600 text-sm">
                Pick out the pricing plan based on your business goals and desired services.
              </p>
            </Card>

            {/* Step 4 */}
            <Card className="bg-white/95 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-12 h-12 bg-[#7c3aed]/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-[#7c3aed]">4</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Add Rewards to the Platform</h3>
              <p className="text-gray-600 text-sm">
                We'll source and add relevant rewards to your platform to implement your programme strategy.
              </p>
            </Card>

            {/* Step 5 */}
            <Card className="bg-white/95 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-12 h-12 bg-[#7c3aed]/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-[#7c3aed]">5</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Onboard Your Customers</h3>
              <p className="text-gray-600 text-sm">
                We'll upload a list of your customers and use targeted communications to encourage them to sign up for
                your rewards programme.
              </p>
            </Card>

            {/* Step 6 */}
            <Card className="bg-white/95 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-12 h-12 bg-[#7c3aed]/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-[#7c3aed]">6</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Get Your Programme Live</h3>
              <p className="text-gray-600 text-sm">
                Your customers will continually receive communication & relevant reward content. You'll be able to
                implement your programme strategy.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
