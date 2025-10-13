"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, MessageSquare, Award, BarChart3, Zap } from "lucide-react"

export default function DemoPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    numberOfCustomers: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/website-leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          message: `Number of Customers: ${formData.numberOfCustomers}\n\n${formData.message}`,
          source: "demo_page",
        }),
      })

      if (response.ok) {
        setIsSuccess(true)
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          numberOfCustomers: "",
          message: "",
        })
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Get Your Highly Personalised Demo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Configured to Help You Achieve Your Commercial Goals
          </p>
          <p className="text-md text-gray-500 mt-4 max-w-2xl mx-auto">
            Set up a call with one of our team members to discuss your requirements, request a customised platform
            preview and get a plan tailored to your business needs.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left Column - What to Expect */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">What to Expect on the Demo:</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Discovery & Problem Diagnosis</h3>
                  <p className="text-gray-600">
                    Our loyalty experts will guide you through a discovery to build a picture of the current problems
                    you are facing and the impact this has on your organisation.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Solution Focused Personalised Demo</h3>
                  <p className="text-gray-600">
                    Based on the information you give us, we'll customise the platform to show exactly how we can
                    address the issues you are facing.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">See the Benefits First-hand</h3>
                  <p className="text-gray-600">
                    Let us demonstrate the vast amount of benefits that come from licensing the Raffily platform for
                    your business.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Get a Business Case</h3>
                  <p className="text-gray-600">
                    We'll build you a business case from your data set that will help you determine the ROI that a
                    programme could provide.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right Column - Contact Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Book Your Discovery Call</CardTitle>
            </CardHeader>
            <CardContent>
              {isSuccess ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                  <p className="text-gray-600">
                    We've received your request and will be in touch shortly to schedule your personalised demo.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">
                        First name<span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="firstName"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">
                        Last name<span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="lastName"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">
                      Business Email<span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="numberOfCustomers">
                      Number of Customers<span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="numberOfCustomers"
                      required
                      placeholder="e.g., 10,000"
                      value={formData.numberOfCustomers}
                      onChange={(e) => setFormData({ ...formData, numberOfCustomers: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about your business and what you'd like to achieve..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <p className="text-xs text-gray-500">
                    Raffily needs the contact information you provide to contact you about our products and services.
                    You may unsubscribe from these communications at any time.
                  </p>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-8">Trusted by top brands to get more customers & increase retention</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-gray-400">BRAND 1</div>
            <div className="text-2xl font-bold text-gray-400">BRAND 2</div>
            <div className="text-2xl font-bold text-gray-400">BRAND 3</div>
            <div className="text-2xl font-bold text-gray-400">BRAND 4</div>
          </div>
        </div>
      </div>
    </div>
  )
}
