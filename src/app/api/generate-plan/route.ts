import { NextResponse } from "next/server";
import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_API_KEY);

export async function POST(req: Request) {
  console.log("=== /api/generate-plan called ===");

  try {
    const body = await req.json();
    console.log("Request body received:", body);

    if (!body.name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const systemPrompt = "You are an expert fitness coach. Create a personalized fitness plan in strict JSON format. Do not include any conversational text, markdown formatting, or explanations outside the JSON object.";
    const userPrompt = `
Generate a fitness plan for:
${JSON.stringify(body, null, 2)}

The output must be a valid JSON object with this exact schema:
{
  "workout": {
    "title": "string",
    "schedule": [
      {
        "day": "string",
        "focus": "string",
        "exercises": ["string"]
      }
    ]
  },
  "diet": {
    "title": "string",
    "meals": [
      {
        "type": "string",
        "items": ["string"]
      }
    ]
  },
  "tips": ["string"]
}
`;

    console.log("Calling Hugging Face SDK...");
    console.log("HF_API_KEY present:", !!process.env.HF_API_KEY);

    // Try Qwen/Qwen2.5-72B-Instruct which is often available on router
    const chatCompletion = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-72B-Instruct",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      max_tokens: 1024,
      temperature: 0.7,
    });

    const text = chatCompletion.choices[0].message.content || "";
    console.log("Text returned by LLM (first 100 chars):", text.substring(0, 100));

    // Clean up the text to ensure it's valid JSON
    let cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    const firstBrace = cleanText.indexOf("{");
    const lastBrace = cleanText.lastIndexOf("}");
    
    if (firstBrace !== -1 && lastBrace !== -1) {
      cleanText = cleanText.substring(firstBrace, lastBrace + 1);
    }

    let plan = null;
    try {
      plan = JSON.parse(cleanText);
    } catch (err) {
      console.error("Failed to parse JSON from LLM. Raw text:", text);
      return NextResponse.json(
        { error: "Failed to parse plan JSON", raw: text },
        { status: 500 }
      );
    }

    return NextResponse.json(plan);
  } catch (err: any) {
    console.error("Plan generation error:", err);
    return NextResponse.json(
      { error: err.message || "Unknown error", details: JSON.stringify(err) },
      { status: 500 }
    );
  }
}
