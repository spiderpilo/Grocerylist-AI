// server.js
import express from 'express';
import dotenv from 'dotenv';
import fetch from 'node-fetch';
import cors from 'cors';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/suggestions', async (req, res) => {
  const { groceryList } = req.body;
  console.log("✅ Received POST request with groceryList:", groceryList);

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a grocery assistant. Based on the list, suggest missing items.'
          },
          {
            role: 'user',
            content: `Here's my grocery list: ${groceryList.join(', ')}. Suggest 3 missing items.`
          }
        ]
      })
    });

    const data = await response.json();
    console.log("🧠 OpenAI raw response:", data);

    const reply = data.choices?.[0]?.message?.content || '';
    const suggestions = reply
      .split('\n')
      .map(line => line.replace(/^[-•\d.\s]+/, '').trim())
      .filter(Boolean);

    console.log("✨ Parsed suggestions:", suggestions);
    res.json({ suggestions });

  } catch (error) {
    console.error("❌ Error fetching from OpenAI:", error);
    res.status(500).json({ error: 'Error fetching suggestions from OpenAI.' });
  }
});

app.listen(3001, () => console.log('✅ Backend server is running on http://localhost:3001'));