import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { ConfirmationEmail } from "@/components/ConfirmationEmail";
import { renderToString } from "react-dom/server";

const resend = new Resend(process.env.RESEND_API_KEY);

function generateRegistrationId(): string {
  const prefix = "TS2025";
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomNum}`;
}

export async function POST(req: NextRequest) {
  try {
    const { fullName, email } = await req.json();

    if (!fullName || !email) {
      return NextResponse.json(
        { error: "Full name and email are required" },
        { status: 400 }
      );
    }

    const registrationId = generateRegistrationId();

    const emailHtml = renderToString(
      ConfirmationEmail({ fullName, registrationId })
    );

    const { data, error } = await resend.emails.send({
      from: "TechSummit 2025 <onboarding@resend.dev>",
      to: email,
      subject: "Registration Confirmed - TechSummit 2025",
      html: emailHtml,
    });

    if (error) {
      console.error("Email sending error:", error);
      return NextResponse.json(
        { error: "Failed to send confirmation email" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        registrationId,
        emailId: data?.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
