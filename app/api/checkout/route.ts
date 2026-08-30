import { NextRequest, NextResponse } from "next/server";
import { Safepay } from "@sfpy/node-sdk";

// Creates a Safepay hosted-checkout session for the advance payment amount
// and returns the URL the browser should redirect to.
//
// Required environment variables (see .env.local.example):
//   SAFEPAY_API_KEY
//   SAFEPAY_V1_SECRET
//   SAFEPAY_WEBHOOK_SECRET
//   SAFEPAY_ENVIRONMENT   ("sandbox" while testing, "production" once live)
//   NEXT_PUBLIC_SITE_URL  (used to build the return/cancel URLs)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const amount = Number(body?.amount);
    const orderId = String(body?.orderId ?? "");

    if (!Number.isFinite(amount) || amount <= 0 || !orderId) {
      return NextResponse.json(
        { error: "A valid amount and orderId are required." },
        { status: 400 },
      );
    }

    const apiKey = process.env.SAFEPAY_API_KEY;
    const v1Secret = process.env.SAFEPAY_V1_SECRET;
    const webhookSecret = process.env.SAFEPAY_WEBHOOK_SECRET ?? "";
    const environment =
      process.env.SAFEPAY_ENVIRONMENT === "production"
        ? "production"
        : "sandbox";
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

    if (!apiKey || !v1Secret) {
      return NextResponse.json(
        {
          error:
            "Payment gateway isn't configured yet. Add SAFEPAY_API_KEY and SAFEPAY_V1_SECRET to your environment variables (see .env.local.example).",
        },
        { status: 500 },
      );
    }

    const safepay = new Safepay({
      environment,
      apiKey,
      v1Secret,
      webhookSecret,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the installed SDK's TypeScript types are stricter about this field than its own documented usage; the string values here match Safepay's official examples.
    } as any);

    // NOTE: Safepay expects amounts in the smallest currency unit (paisas —
    // 1 PKR = 100 paisas). Test a small real amount in the sandbox first to
    // confirm this before going live.
    const amountInPaisas = Math.round(amount * 100);

    const { token } = await safepay.payments.create({
      amount: amountInPaisas,
      currency: "PKR",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- guarding against the same overly-strict SDK types as above.
    } as any);

    const url = safepay.checkout.create({
      token,
      orderId,
      cancelUrl: `${siteUrl}/payment/cancel`,
      redirectUrl: `${siteUrl}/payment/success`,
      source: "custom",
      webhooks: true,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- guarding against the same overly-strict SDK types as above.
    } as any);

    return NextResponse.json({ url });
  } catch (error) {
    console.error("Safepay checkout error:", error);
    return NextResponse.json(
      { error: "Could not start the payment. Please try again." },
      { status: 500 },
    );
  }
}
