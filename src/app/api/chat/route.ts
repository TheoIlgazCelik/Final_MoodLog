import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Concern detection (server-side)
function checkConcerningMessage(message: string): string | null {
  const concerningKeywords = [
    "suicide",
    "die",
    "suicidal",
    "kill myself",
    "end my life",
    "worthless",
    "hopeless",
    "can't go on",
    "self harm",
    "cut myself",
  ];

  for (const keyword of concerningKeywords) {
    if (message.toLowerCase().includes(keyword)) {
      return `I hear that you're going through something very difficult. You're not alone.  
If you're in immediate danger, please call **111** right away.  
You can also reach out to [Lifeline NZ](https://www.lifeline.org.nz/) at **0800 543 354** (24/7).  
Or text/call **1737** to talk with a trained counselor right now.`;
    }
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    console.log("Incoming messages:", messages);

    // Check last user message before calling Groq
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === "user") {
      const concernResponse = checkConcerningMessage(lastMessage.content);
      if (concernResponse) {
        return NextResponse.json({ reply: concernResponse });
      }
    }

    // Call Groq API for chat completion (server-side)
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
    });

    return NextResponse.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) { // Error handling
    if (error instanceof Groq.APIError) {
      console.error("Groq API error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    throw error;
  }
}
