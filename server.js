
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get("/", (req, res) => {
  res.json({
    name: "WORM GPT",
    version: "2.0",
    status: "online"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "اكتب رسالة صحيحة"
      });
    }

    if (message.length > 10000) {
      return res.status(400).json({
        error: "الرسالة طويلة جداً"
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: message,
      config: {
        systemInstruction:
          "أنت WORM GPT، مساعد ذكي. أجب باللغة التي يستخدمها الشخص، وكن واضحاً ومفيداً."
      }
    });

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({
      error: "حدث خطأ في الاتصال بالذكاء الاصطناعي"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`WORM GPT running on port ${PORT}`);
});
