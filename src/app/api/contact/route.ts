import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);

    // In production, this would store in DB or send via email service.
    // For now, log and return success.
    // Future: prisma.inquiry.create({ data }) or Resend email
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.log("Contact form submission:", data);
    }

    return NextResponse.json({
      success: true,
      data: { message: "Thank you for your inquiry. We will respond within 1-2 business days." },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { success: false, error: "Invalid form data. Please check your inputs." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
