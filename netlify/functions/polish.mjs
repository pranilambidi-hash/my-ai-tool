import { GoogleGenAI } from "@google/genai";

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const { text, tone = "clear and professional" } = await req.json();

    if (!text || text.trim().length === 0) {
      return Response.json({ error: "Please enter some text." }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Rewrite the following text to be ${tone}. Return only the rewritten text, no intro or quotes:\n\n${text}`,
    });

    return Response.json({ result: response.text });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Failed to process text." }, { status: 500 });
  }
};

export const config = {
  path: "/api/polish",
};