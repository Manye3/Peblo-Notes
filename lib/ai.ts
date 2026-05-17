import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT =
  "You are a smart productivity assistant. Analyze the note content and respond ONLY with valid JSON. Be concise, accurate, and actionable.";

interface AIResult {
  summary?: string;
  action_items?: string[];
  suggested_title?: string;
}

/**
 * Generate AI analysis for a note.
 * Supports actions: "summary", "actions", "title", "all"
 */
export async function generateAIContent(
  title: string,
  content: string,
  action: "summary" | "actions" | "title" | "all"
): Promise<AIResult> {
  const userPrompts: Record<string, string> = {
    all: `Analyze this note:\n\nTitle: ${title}\n\nContent: ${content}\n\nRespond with JSON:\n{\n  "summary": "2-3 sentence summary of the note",\n  "action_items": ["specific action item 1", "specific action item 2"],\n  "suggested_title": "a clear, descriptive title"\n}`,
    summary: `Analyze this note and provide a concise summary.\n\nTitle: ${title}\n\nContent: ${content}\n\nRespond with JSON:\n{\n  "summary": "2-3 sentence summary of the note"\n}`,
    actions: `Analyze this note and extract action items.\n\nTitle: ${title}\n\nContent: ${content}\n\nRespond with JSON:\n{\n  "action_items": ["specific action item 1", "specific action item 2"]\n}`,
    title: `Analyze this note and suggest a better title.\n\nTitle: ${title}\n\nContent: ${content}\n\nRespond with JSON:\n{\n  "suggested_title": "a clear, descriptive title"\n}`,
  };

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: userPrompts[action],
      },
    ],
  });

  const textBlock = message.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text response from AI");
  }

  // Extract JSON from response (handle markdown code blocks)
  let jsonStr = textBlock.text.trim();
  const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    jsonStr = jsonMatch[1].trim();
  }

  return JSON.parse(jsonStr) as AIResult;
}
