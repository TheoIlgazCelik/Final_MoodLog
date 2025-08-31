import { NextResponse } from 'next/server';
import groqClient from '@/lib/config';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    
    const completion = await groqClient.chat.completions.create({
      messages: [{ role: "user", content: message }],
      model: "mixtral-8x7b-32768",
      temperature: 0.7,
      max_tokens: 1024,
    });

    return NextResponse.json({
      response: completion.choices[0]?.message?.content || 'No response generated'
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}