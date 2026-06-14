import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const app = express();
const PORT = 3000;

app.use(express.json());

// API routes FIRST
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    
    // Call Gemini API
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are the AI-Solutions Virtual Assistant. Help customers learn about our AI services, address their problems, recommend solutions, and schedule demos. Services: AI Virtual Assistant, AI Software Development, AI Prototyping, AI Consulting. Keep answers concise and helpful.",
      }
    });

    // We can just ask it directly using generateContent with history formatted if we want, or use the chat API.
    // For simplicity, we just use generateContent with system instruction.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...history.map((msg: any) => ({
          role: msg.role === 'ai' ? 'model' : 'user',
          parts: [{ text: msg.content }]
        })),
        { role: 'user', parts: [{ text: message }]}
      ],
      config: {
        systemInstruction: "You are the AI-Solutions Virtual Assistant. Help customers learn about our AI services, address their problems, recommend solutions, and schedule demos. Services we offer: AI Virtual Assistant, AI Software Development, AI Prototyping, AI Consulting. Keep answers professional, concise, and helpful."
      }
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error('Error with chat:', error);
    res.status(500).json({ error: 'Failed to process request' });
  }
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
