// api/chat.js
export default async function handler(req, res) {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    try {
      const { message } = req.body;

      // Simulate AI response (FREE - no API key needed)
      const aiResponse = simulateAIResponse(message);
      
      res.status(200).json({ 
        success: true,
        reply: aiResponse,
        from: "ESP32-Vercel-AI"
      });
    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}

// Simple AI simulation - FREE!
function simulateAIResponse(message) {
  const responses = [
    `Hai! Saya AI di Vercel. Anda berkata: "${message}"`,
    `ESP32 Anda terhubung! Pesan: "${message}"`,
    `Vercel + ESP32 = Keren! Anda tanya: "${message}"`,
    `Ini response dari Vercel. Pesan Anda: "${message}"`
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}