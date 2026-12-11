import { NextResponse } from "next/server";

interface EnquiryPayload {
  name?: unknown;
  phone?: unknown;
  product?: unknown;
  message?: unknown;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiry requests. Please wait a minute or call 81252 85680 directly.",
      },
      { status: 429 }
    );
  }

  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const rawPhone = typeof body.phone === "string" ? body.phone.trim() : "";
  const product = typeof body.product === "string" ? body.product.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid customer name." },
      { status: 400 }
    );
  }

  const digits = rawPhone.replace(/\D/g, "");
  const normalizedDigits =
    digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (!/^[6-9]\d{9}$/.test(normalizedDigits)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a valid 10-digit Indian mobile number.",
      },
      { status: 400 }
    );
  }

  if (!product || product.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please select a product of interest." },
      { status: 400 }
    );
  }

  if (message.length < 5 || message.length > 1000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a short message describing your requirement.",
      },
      { status: 400 }
    );
  }

  const referenceId = `ASE-${Date.now().toString(36).toUpperCase()}`;

  // Initial static phase logs enquiry server-side; ready for PostgreSQL / email integration in Phase 3
  console.info("[AS Enterprises Enquiry]", {
    referenceId,
    name,
    phone: normalizedDigits,
    product,
    messageLength: message.length,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message:
        "Thank you! Your enquiry has been received by AS Enterprises. For immediate assistance, you can also send a copy via WhatsApp or call 81252 85680.",
    },
    { status: 201 }
  );
}

