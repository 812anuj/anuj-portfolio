import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactRequest {
    name: string;
    email: string;
    message: string;
}

function isContactRequest(value: unknown): value is ContactRequest {
    return (
        typeof value === "object" &&
        value !== null &&
        "name" in value &&
        typeof value.name === "string" &&
        "email" in value &&
        typeof value.email === "string" &&
        "message" in value &&
        typeof value.message === "string"
    );
}

export async function POST(request: Request) {
    try {
        const body: unknown = await request.json();

        if (!isContactRequest(body)) {
            return NextResponse.json(
                { success: false, message: "Invalid form data." },
                { status: 400 }
            );
        }

        const { name, email, message } = body;

        if (!name.trim() || !email.trim() || !message.trim()) {
            return NextResponse.json(
                { success: false, message: "All fields are required." },
                { status: 400 }
            );
        }

        if (
            name.length > 100 ||
            email.length > 254 ||
            message.length > 5000 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            return NextResponse.json(
                { success: false, message: "Please check your submitted details." },
                { status: 400 }
            );
        }

        const apiKey = process.env.RESEND_API_KEY;
        const contactEmail = process.env.CONTACT_EMAIL;

        if (!apiKey || !contactEmail) {
            return NextResponse.json(
                { success: false, message: "Email service is not configured." },
                { status: 500 }
            );
        }

        const resend = new Resend(apiKey);

        const { data, error } = await resend.emails.send({
            from: "Anuj Portfolio <onboarding@resend.dev>",
            to: [contactEmail],
            replyTo: email,
            subject: `New portfolio message from ${name}`,
            text: `
                Name: ${name}
                Email: ${email}
                Message: ${message}
                            `,
        });

        if (error) {
            console.error("Resend error:", error);

            return NextResponse.json(
                { success: false, message: "Unable to send your message." },
                { status: 500 }
            );
        }

        console.log("Email sent successfully:", data?.id);

        return NextResponse.json({
            success: true,
            message: "Your message has been sent successfully!",
        });

    } catch (error) {
        console.error("Contact API error:", error);

        return NextResponse.json(
            { success: false, message: "Something went wrong." },
            { status: 500 }
        );
    }
}
