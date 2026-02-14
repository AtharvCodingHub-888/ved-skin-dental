
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, treatment, day, message } = body;

    // Validate required fields
    if (!name || !phone || !treatment) {
      return NextResponse.json(
        { error: "Name, phone, and treatment are required" },
        { status: 400 }
      );
    }

    // Try to send email via Resend if API key is configured
    const resendKey = process.env.RESEND_API_KEY;

    if (resendKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(resendKey);

      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
        to: process.env.CLINIC_EMAIL || "clinic@vedclinic.com",
        subject: `New Appointment Request — ${treatment}`,
        html: `
          <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #0A2540, #2EC4B6); padding: 24px; border-radius: 12px 12px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 20px;">New Appointment Request</h1>
            </div>
            <div style="background: #ffffff; padding: 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #64748B; font-size: 14px; width: 140px;">Patient Name</td>
                  <td style="padding: 8px 0; color: #0F172A; font-weight: 600; font-size: 14px;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748B; font-size: 14px;">Phone</td>
                  <td style="padding: 8px 0; color: #0F172A; font-weight: 600; font-size: 14px;">${phone}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748B; font-size: 14px;">Treatment</td>
                  <td style="padding: 8px 0; color: #2EC4B6; font-weight: 600; font-size: 14px;">${treatment}</td>
                </tr>
                ${day ? `<tr>
                  <td style="padding: 8px 0; color: #64748B; font-size: 14px;">Preferred Day</td>
                  <td style="padding: 8px 0; color: #0F172A; font-weight: 600; font-size: 14px;">${day}</td>
                </tr>` : ""}
                ${message ? `<tr>
                  <td style="padding: 8px 0; color: #64748B; font-size: 14px; vertical-align: top;">Message</td>
                  <td style="padding: 8px 0; color: #0F172A; font-size: 14px;">${message}</td>
                </tr>` : ""}
              </table>
            </div>
          </div>
        `,
      });
    } else {
      // Log the appointment request if no Resend API key
      console.log("📋 New Appointment Request (Resend not configured):");
      console.log({ name, phone, treatment, day, message });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
