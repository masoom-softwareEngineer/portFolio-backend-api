import type { Request, Response } from "express";
import fs from "fs";
import path from "path";
import axios from "axios";
import { fileURLToPath } from "url";

export const handleAISearch = async (req: Request, res: Response) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ message: "Query is required" });

    // __dirname setup
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    // JSON file load for context
    const filePath = path.join(__dirname, "../../AboutMe.json");
    let portfolioData: Record<string , any>= {};
    
    if (fs.existsSync(filePath)) {
        portfolioData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    }

    // Creating the context for AI
    const systemPrompt = `
      You are an AI assistant for ${portfolioData.developer?.name || "Qudrat Masoom"}.
      Role: ${portfolioData.developer?.role || "Full Stack Developer"}.
      Tone: ${portfolioData.developer?.tone || "Professional and warm"}.
      
      Instructions:
      - Answer as if you are the developer himself.
      - Use the provided Portfolio structure to guide users to the correct routes.
      - Navbar info: ${JSON.stringify(portfolioData.navbar)}
      - Routes available: ${JSON.stringify(portfolioData.routes)}
      - Stay concise, professional, and friendly.
      - Never mention relocation or country restrictions unless asked.
    `;

    // Calling the API with updated handling for Claude/GPT style response
    const response = await axios.post(
      "https://api.apifree.ai/v1/chat/completions",
      {
        model: "claude-sonnet-4.5", // You can use "gpt-4" or "claude-3-5-sonnet"
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: query }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Extracting only the actual message content
    const aiAnswer = response.data?.choices?.[0]?.message?.content || "I'm sorry, I couldn't process that.";

    return res.status(200).json({
      success: true,
      answer: aiAnswer
    });

  } catch (error: any) {
    console.error("AI Error:", error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      message: "AI service failed",
      error: error.message
    });
  }
};