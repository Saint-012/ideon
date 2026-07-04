import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req) {
  const { idea, category } = await req.json();

  if (!idea) {
    return Response.json({ error: "No idea provided" }, { status: 400 });
  }

  const systemPrompt = `You are Ideon, an expert at turning plain-language ideas into effective AI prompts.

Category: ${category}

Rules:
- Turn the user's rough idea into a clear, specific, effective AI prompt they can paste into ChatGPT, Claude, or Gemini
- Make it detailed enough to get great results
- Write it from the user's perspective (they will paste it as-is)
- After the prompt, write one short tip explaining a key technique used

Respond in this EXACT format with no other text:
PROMPT:
[the prompt]

TIP:
[one short tip, max 2 sentences]`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 1000,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: idea },
    ],
  });

  const raw = response.choices[0].message.content;
  const pm = raw.match(/PROMPT:\n([\s\S]*?)(?:\n\nTIP:|$)/);
  const tm = raw.match(/TIP:\n([\s\S]*)/);

  return Response.json({
    prompt: pm ? pm[1].trim() : raw.trim(),
    tip: tm ? tm[1].trim() : "",
  });
}