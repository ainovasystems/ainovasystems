import { NextResponse } from "next/server"

const WEBHOOK_URL = process.env.WEBHOOK_URL || "https://your-webhook-url.com/webhook"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate required fields
    const { name, email, phone, company } = body

    if (!name || !email) {
      return NextResponse.json({ error: "Nombre y email son requeridos" }, { status: 400 })
    }

    const formattedData = {
      nombre: name,
      email: email,
      telefono: phone || "",
      empresa: company || "",
      fecha: new Date().toISOString(),
    }

    console.log("[v0] Contact form submission:", formattedData)

    try {
      const webhookResponse = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedData),
      })

      if (!webhookResponse.ok) {
        console.error("[v0] Webhook error:", await webhookResponse.text())
        // Continue anyway - we don't want to fail the user's submission
      } else {
        console.log("[v0] Data sent to webhook successfully")
      }
    } catch (webhookError) {
      console.error("[v0] Error sending to webhook:", webhookError)
      // Continue anyway - we don't want to fail the user's submission
    }

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: "Datos recibidos correctamente. Nos pondremos en contacto contigo pronto.",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error processing contact form:", error)
    return NextResponse.json({ error: "Error al procesar la solicitud" }, { status: 500 })
  }
}
