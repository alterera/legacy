import { NextResponse } from "next/server";
import { checkOrigin, getClientIp, rateLimit } from "@/lib/api-utils";
import { conversionEventSchema } from "@/lib/validations";

export const runtime = "nodejs";

const ACCESS_TOKEN = process.env.META_ACCESS_TOKEN || "";
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

export async function POST(request: Request) {
  try {
    if (!checkOrigin(request)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const ip = getClientIp(request);
    if (!rateLimit(`conversion:${ip}`, 20, 60_000)) {
      return NextResponse.json(
        { error: "Too many requests" },
        { status: 429 }
      );
    }

    if (!ACCESS_TOKEN || !PIXEL_ID) {
      return NextResponse.json(
        { error: "Conversion tracking not configured" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const parsed = conversionEventSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const { eventName, eventData } = parsed.data;

    const response = await fetch(
      `https://graph.facebook.com/v18.0/${PIXEL_ID}/events`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: [
            {
              event_name: eventName,
              event_time: Math.floor(Date.now() / 1000),
              user_data: {
                client_ip_address: ip,
                client_user_agent: request.headers.get("user-agent") || "",
              },
              custom_data: eventData,
            },
          ],
          access_token: ACCESS_TOKEN,
        }),
      }
    );

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Failed to send event");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Conversion API Error:", error);
    return NextResponse.json(
      { error: "Failed to process conversion event" },
      { status: 500 }
    );
  }
}
