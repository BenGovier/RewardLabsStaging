import { type NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"

interface DemoRequest {
  firstName: string
  lastName: string
  businessEmail: string
  numberOfCustomers: string
  message: string
  timestamp: Date
  ipAddress?: string
  userAgent?: string
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, businessEmail, numberOfCustomers, message } = body

    // Validation
    if (!firstName || !lastName || !businessEmail || !numberOfCustomers) {
      return NextResponse.json({ error: "All required fields must be filled" }, { status: 400 })
    }

    // Email format validation
    const emailRegex = /^\S+@\S+\.\S+$/
    if (!emailRegex.test(businessEmail)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Connect to MongoDB
    const db = await getDb()
    const demoRequestsCollection = db.collection("demoRequests")

    // Get client IP and user agent
    const ipAddress = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown"
    const userAgent = request.headers.get("user-agent") || "unknown"

    // Prepare data for insertion
    const demoRequestData: DemoRequest = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      businessEmail: businessEmail.trim().toLowerCase(),
      numberOfCustomers: numberOfCustomers.trim(),
      message: message?.trim() || "",
      timestamp: new Date(),
      ipAddress,
      userAgent,
    }

    // Insert into MongoDB
    const result = await demoRequestsCollection.insertOne(demoRequestData)

    if (!result.insertedId) {
      throw new Error("Failed to insert demo request")
    }

    return NextResponse.json(
      {
        success: true,
        message: "Demo request submitted successfully",
        id: result.insertedId,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Demo request error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
