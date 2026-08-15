import "dotenv/config";
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const port = process.env.PORT || 3000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "AI service is not configured",
      });
    }

    const messages = Array.isArray(req.body?.messages)
      ? req.body.messages
      : [];

    if (!messages.length) {
      return res.status(400).json({
        error: "Messages are required",
      });
    }

    const safe = messages.slice(-30).map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 8000),
    }));

    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: safe,
      temperature: 0.7,
    });

    const message = completion.choices?.[0]?.message?.content;

    if (!message) {
      return res.status(502).json({
        error: "Empty AI response",
      });
    }

    res.json({ message });
  } catch (error) {
    console.error("AI request failed:", error);

    const status = error?.status || 500;

    res.status(status).json({
      error: error?.message || "AI request failed",
    });
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log(`AI backend running on http://localhost:${port}`);
});