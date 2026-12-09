import nodemailer from "nodemailer";
import {
  INQUIRY_PROJECT_SIZES,
  INQUIRY_SERVICES,
} from "@/constants/projectInquiry";

interface InquiryPayload {
  fullName: string;
  email: string;
  service: string;
  projectSize: string;
  details: string;
}

function isInquiryPayload(value: unknown): value is InquiryPayload {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const payload = value as Record<string, unknown>;

  return (
    typeof payload.fullName === "string" &&
    typeof payload.email === "string" &&
    typeof payload.service === "string" &&
    typeof payload.projectSize === "string" &&
    typeof payload.details === "string"
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { error: "Please submit a valid inquiry." },
      { status: 400 },
    );
  }

  if (!isInquiryPayload(payload)) {
    return Response.json(
      { error: "Please complete the inquiry form and try again." },
      { status: 400 },
    );
  }

  const fullName = payload.fullName.trim();
  const email = payload.email.trim();
  const service = payload.service;
  const projectSize = payload.projectSize;
  const details = payload.details.trim();

  if (
    !fullName ||
    fullName.length > 120 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !INQUIRY_SERVICES.some((option) => option === service) ||
    !INQUIRY_PROJECT_SIZES.some((option) => option.name === projectSize) ||
    details.length > 500
  ) {
    return Response.json(
      { error: "Some inquiry details are invalid. Please review and try again." },
      { status: 400 },
    );
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const recipient = process.env.INQUIRY_TO_EMAIL;

  if (!gmailUser || !gmailAppPassword || !recipient) {
    console.error("Project inquiry Gmail SMTP is not configured.");
    return Response.json(
      { error: "Email delivery is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  try {
    await transporter.sendMail({
      from: {
        name: "Pixiola Project Inquiry",
        address: gmailUser,
      },
      to: recipient,
      replyTo: {
        name: fullName,
        address: email,
      },
      subject: `New project inquiry: ${service}`,
      text: [
        "A new project inquiry was submitted through the Pixiola website.",
        "",
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Project size: ${projectSize}`,
        details ? `Project details: ${details}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch (error) {
    console.error("Failed to send project inquiry email.", error);
    return Response.json(
      { error: "We couldn't send your inquiry right now. Please try again." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}
