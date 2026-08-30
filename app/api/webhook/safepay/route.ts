import { NextRequest, NextResponse } from "next/server";
import { Safepay } from "@sfpy/node-sdk";

// Register this URL (https://yourdomain.com/api/webhook/safepay) in your
// Safepay dashboard. This handler verifies and logs the event — before going
// live, persist confirmed payments against the order once there's a
// database / order-storage layer.
export async function POST(request: NextRequest) {
  const apiKey = process.env.SAFEPAY_API_KEY;
  const v1Secret = process.env.SAFEPAY_V1_SECRET;
  const webhookSecret = process.env.SAFEPAY_WEBHOOK_SECRET;

  if (!apiKey || !v1Secret || !webhookSecret) {
    console.error("Safepay webhook called but env vars are not configured.");
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  const safepay = new Safepay({
    environment:
      process.env.SAFEPAY_ENVIRONMENT === "production" ? "production" : "sandbox",
    apiKey,
    v1Secret,
    webhookSecret,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the installed SDK's TypeScript types are stricter about this field than its own documented usage; the string values here match Safepay's official examples.
  } as any);

  try {
    // clone() so the SDK can read the raw body for signature verification
    // without consuming the stream we might still want to inspect.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the SDK expects a Node-style request; Next.js route handlers use the Fetch API Request instead, but the method only reads headers/body which are compatible at runtime.
    const valid = await safepay.verify.webhook(request.clone() as any);

    if (!valid) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const payload = await request.json().catch(() => null);
    console.log("Safepay webhook verified:", payload);

    // TODO: persist confirmed payment against the order once there's a
    // database / order-storage layer.

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Safepay webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
