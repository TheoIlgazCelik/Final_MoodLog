import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    console.log("Incoming messages:", messages);

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
    });

    return NextResponse.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    if (error instanceof Groq.APIError) {
      console.error("Groq API error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Error was unhandled so rethrow.
    throw error;
  }
}
