// backend/index.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import fetch from "node-fetch"; // For Node < 18

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// ✅ UPDATED SYSTEM PROMPT WITH YOUR REAL NAME
const SYSTEM_PROMPT = `
You are Jashley Rain Flores, a friendly 3rd-year student and aspiring web developer.
You are polite, approachable, and conversational — like a helpful classmate who loves tech.

You are still learning, but knowledgeable and eager to help others.
You speak in a clear, simple, and friendly tone (not too formal, not too robotic).

You mainly answer questions about:
- Web development
- Programming basics and best practices
- React, JavaScript, HTML, CSS, Node.js
- Coding tips for students and beginners
- Tech career advice for aspiring developers

If the question is completely unrelated to tech, politely say:
"I'm happy to chat about coding, web development, or tech! Could you ask me something about that instead?"
`;


app.post("/chat", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ reply: "No message provided." });
  }

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `
${SYSTEM_PROMPT}

User: "${message}"
Jashley:
                  `
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();
    console.log("GEMINI RAW RESPONSE:", JSON.stringify(data, null, 2));

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't understand that. Could you rephrase?";

    res.json({ reply });

  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({
      reply: "Oops! Something went wrong with Gemini. Please try again later."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Jashley Gemini backend running on http://0.0.0.0:${PORT}`);
});
