import { NextRequest, NextResponse } from "next/server";
import { products } from "../../data/products";

// AI Shopping Assistant — takes a customer question and recommends real
// products from our own catalog. Requires ANTHROPIC_API_KEY (get one free
// at console.anthropic.com — new accounts get starter credit).
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = String(body?.message ?? "").trim();

    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "AI assistant isn't configured yet. Add ANTHROPIC_API_KEY to your environment variables to enable it.",
        },
        { status: 500 },
      );
    }

    // Keep the catalog compact so the model has real product names/prices to
    // ground its answer in — this stops it from inventing products we don't
    // actually sell.
    const catalogSummary = products
      .map((p) => `- ${p.name} | ${p.category} | ${p.price}`)
      .join("\n");

    const systemPrompt = `You are the friendly shopping assistant for Fashion Hub, an online store in Pakistan selling fashion and mobile accessories. Only recommend products from the catalog below — never invent products that aren't listed. Keep replies short (2-4 sentences), warm, and mention specific product names and prices from the catalog. If nothing in the catalog fits, say so honestly and suggest the closest alternative.

Catalog:
${catalogSummary}`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5",
        max_tokens: 300,
        system: systemPrompt,
        messages: [{ role: "user", content: message }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error("Anthropic API error:", response.status, errText);
      return NextResponse.json(
        { error: "The AI assistant couldn't respond right now. Please try again." },
        { status: 502 },
      );
    }

    const data = await response.json();
    const reply =
      data?.content?.find((block: { type: string }) => block.type === "text")
        ?.text ?? "Sorry, I couldn't come up with a recommendation just now.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("AI assistant error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
