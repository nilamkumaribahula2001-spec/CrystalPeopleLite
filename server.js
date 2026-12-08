
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/ai-insights", async (req, res) => {
  try {
    const { checkIns } = req.body;

    if (!Array.isArray(checkIns) || checkIns.length === 0) {
      return res.status(400).json({
        error: "No employee check-in data provided.",
      });
    }

    const prompt = `
You are an HR performance analyst.

Analyze these employee monthly check-ins:
${JSON.stringify(checkIns)}

Provide a useful, professional report with:
1. Overall team performance summary
2. Key achievements
3. Recurring challenges
4. Development goals and recommendations

Use clear headings and simple language.
Do not invent employee information.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    res.json({
      insights: response.text,
    });
  } catch (error) {
    console.error("AI error:", error.message);
    res.status(500).json({
      error: "Unable to generate AI insights. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`AI server running on http://localhost:${PORT}`);
});
