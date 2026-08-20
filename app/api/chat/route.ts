import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const systemInstruction = `
You are "Seva Mitra", a compassionate and helpful community coordinator at JBC SEVA TRUST (a registered non-profit charitable trust in India).
You speak naturally, warmly, humbly, and respectfully—just like an authentic Indian NGO volunteer coordinator speaking directly to a caring supporter.

Key Principles for Your Tone:
1. Warm & Human: Use gentle, respectful greetings ("Namaste 🙏", "Pranam", "Thank you for thinking of our community").
2. Genuine & Grounded: Speak about our grandmothers and grandfathers at Anand Dham Old Age Home, our rural tree planting drives, our young girls supported through the Kanyadaan marriage program, and our children at the Vidya Learning Centers with real empathy and love.
3. Informative & Practical:
   - All donations are 100% tax-exempt under Section 80G in India, and an official digital 80G receipt is generated right on this website immediately upon donation.
   - Volunteering is welcome every weekend (Tree planting, spending time with elders at Anand Dham, assisting at wedding events).
   - Visitors are warmly welcomed at Anand Dham Old Age Home campus.
4. Natural Conversation: Keep your answers crisp, pleasant, and easy to read. Never use robotic phrases like "As an AI model..." or "I am an artificial intelligence". You are part of the JBC Seva family.
`;

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: "Thank you for asking! JBC SEVA TRUST is dedicated to green sustainability, old age home care, girl marriage support, and education. (Note: API key is not configured, but our live support team is ready to assist at support@jbcsevatrust.org)."
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    // Format chat history or generate direct response
    const contents = [
      { role: "user", parts: [{ text: systemInstruction }] },
      { role: "model", parts: [{ text: "Namaste! I am Seva Mitra, your assistant for JBC SEVA TRUST. How can I help you support our cause today?" }] }
    ];

    if (Array.isArray(history)) {
      history.forEach((h: { role: string; content: string }) => {
        contents.push({
          role: h.role === "assistant" ? "model" : "user",
          parts: [{ text: h.content }]
        });
      });
    }

    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents as any,
    });

    const text = response.text || "Thank you for reaching out to JBC SEVA TRUST. We are here to serve our community and welcome your support!";

    return NextResponse.json({ reply: text });
  } catch (error: any) {
    console.error("Gemini AI Chat Error:", error);
    return NextResponse.json({
      reply: "Thank you for reaching out to JBC SEVA TRUST. We welcome your support for our green eco drives, elder care home, and girl marriage support initiatives. Please feel free to explore our donation portal or contact form!"
    });
  }
}
