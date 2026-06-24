import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Full-stack API endpoint for mood evaluation with Gemini
app.post("/api/vibe", async (req, res) => {
  try {
    const { mood } = req.body;
    if (!mood || typeof mood !== "string") {
      return res.status(400).json({ error: "Mood string is required" });
    }

    const ai = getGeminiClient();
    const systemPrompt = `You are the core intelligence of VAULT, an elite, highly exclusive subterranean avant-garde directory and archive.
The environment is luxury brutalist: raw, monochromatic, sharp, cerebral, high-fashion.
Interpret the user's input mood or text, and generate a customized, artistic, poetic recommendations for hidden architectural spaces, secret soundscapes, dark industrial techno sets, or tactile archive garments.
Maintain an ultra-refined, mysterious, and heavy tone. Use short, sharp, and sophisticated sentences.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Evaluate this mood state: "${mood}"`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vibe: {
              type: Type.STRING,
              description: "A high-fashion, sensory, tactile, poetic brutalist description of the interpreted mood."
            },
            recommendation: {
              type: Type.STRING,
              description: "A highly specific, exclusive subterranean experience, archive installation, or soundscape matching their vibe."
            },
            secretCoordinates: {
              type: Type.STRING,
              description: "A mysterious warehouse location or coordinate like '52.4821° N, 13.3105° E // SILO_04_SUBSECTION_C'"
            },
            passcode: {
              type: Type.STRING,
              description: "A unique tactical clearance key like 'KEY-9482-RAW'"
            }
          },
          required: ["vibe", "recommendation", "secretCoordinates", "passcode"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI model");
    }

    const result = JSON.parse(text.trim());
    return res.json(result);
  } catch (error: any) {
    console.error("Vibe recommendation failed:", error);
    return res.status(500).json({
      error: error.message || "An error occurred while communicating with VAULT Core Intelligence.",
    });
  }
});

// App routing and Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VAULT Server running on http://localhost:${PORT}`);
  });
}

startServer();
