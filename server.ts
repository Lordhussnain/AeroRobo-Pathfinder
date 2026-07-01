import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Gemini Google Search Grounding
  app.post("/api/topic-updates", async (req, res) => {
    try {
      const { topicName, topicDescription } = req.body;
      
      if (!topicName) {
        return res.status(400).json({ error: "topicName is required" });
      }

      // Initialize Gemini Client
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `Can you provide a very brief (2-3 sentences max) update on the latest real-world developments or recent breakthroughs in the field of: "${topicName}" (${topicDescription})?`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        tools: [
          { googleSearch: {} }
        ]
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error("Error fetching topic updates:", error);
      res.status(500).json({ error: "Failed to fetch updates." });
    }
  });

  // API Route for generating a custom project
  app.post("/api/generate-project", async (req, res) => {
    try {
      const { phaseTitle, userInstructions, pageContext } = req.body;
      
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `Create a new hands-on project for the engineering phase "${phaseTitle}". 
The user requested: "${userInstructions || 'Surprise me with a relevant, challenging project.'}".

Here is some context about the current curriculum and page state:
<context>
${pageContext || 'No context provided.'}
</context>

Ensure the project fits well with this context.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT" as any,
            properties: {
              id: { type: "STRING" as any, description: "Generate a unique ID like 'custom-proj-1'" },
              title: { type: "STRING" as any },
              description: { type: "STRING" as any },
              objective: { type: "STRING" as any },
              materials: {
                type: "ARRAY" as any,
                items: { type: "STRING" as any }
              },
              steps: {
                type: "ARRAY" as any,
                items: { type: "STRING" as any }
              },
              codeTemplate: {
                type: "OBJECT" as any,
                properties: {
                  filename: { type: "STRING" as any },
                  language: { type: "STRING" as any },
                  code: { type: "STRING" as any }
                },
                required: ["filename", "language", "code"]
              }
            },
            required: ["id", "title", "description", "objective", "materials", "steps", "codeTemplate"]
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response text");
      
      const projectData = JSON.parse(text);
      res.json({ project: projectData });
    } catch (error: any) {
      console.error("Error generating project:", error);
      res.status(500).json({ error: "Failed to generate project." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
