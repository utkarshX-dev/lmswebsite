import Course from "../model/courseModel.js";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

export const searchWithAi = async (req, res) => {
  try {
    const { input } = req.body;

    if (!input || !input.trim()) {
      return res.status(400).json({ message: "Search Query is required" });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are an intelligent assistant for an LMS platform.

User query:
"${input}"

Return ONE most relevant keyword from this list:
- App Development
- Web Development
- AI / ML
- Data Science
- Data Analytics
- Ethical Hacking
- UI / UX Designing
- Data Structures and Algorithms
- Others

Rules:
- Only one keyword
- No explanation
- No extra text
- If nothing matches, return empty output
      `,
    });

    const keyword = response.candidates?.[0]?.content?.parts?.[0]?.text
      ?.replace(/[\n"]/g, "")
      ?.trim();

    if (!keyword) {
      return res.status(200).json({ courses: [] });
    }

    const courses = await Course.find({
      isPublished: true,
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { subTitle: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
        { category: { $regex: keyword, $options: "i" } },
      ],
    });

    return res.status(200).json({ courses });
  } catch (error) {
    return res.status(500).json({
      message: `Search With AI Error: ${error.message}`,
    });
  }
};
