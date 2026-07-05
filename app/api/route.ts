import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return Response.json({ reply: "No message found" }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const result = await model.generateContent(message);
    const response = await result.response;

    return Response.json({
      reply: response.text(),
    });

  } catch (error) {
    console.error(error);

    return Response.json(
      { reply: "Error in AI response" },
      { status: 500 }
    );
  }
}