// server.js
require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const Groq = require('groq-sdk'); // Import Groq SDK
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- Serve Static Files ---
// Serve files directly from the project root (including dashboard.html, dashboard.css, etc.)
app.use(express.static(path.join(__dirname)));
// Explicitly serve the Images directory if needed
app.use('/Images', express.static(path.join(__dirname, 'Images')));

// --- Groq API Setup ---
const GROQ_API_KEY = process.env.GROQ_API_KEY;
if (!GROQ_API_KEY) {
    console.error("ERROR: GROQ_API_KEY is not set in the .env file.");
}
// Initialize Groq client
const groq = GROQ_API_KEY ? new Groq({ apiKey: GROQ_API_KEY }) : null;

// --- Routes ---
// Serve the main dashboard file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// Handle chat requests using Groq
app.post('/api/chat', async (req, res) => {
    const userMessage = req.body.message;

    if (!groq) { // Check if client was initialized
        return res.status(500).json({ error: 'Server configuration error: Groq API key not set or invalid.' });
    }

    if (!userMessage) {
        return res.status(400).json({ error: 'Message is required in the request body.' });
    }

    try {
        // System prompt - tailor for the specific model if needed, but this is a good general start
        const systemPrompt = "You are Krishi AI Advisor, a helpful AI assistant for Indian farmers, working for SmartFarm. Answer questions related to crops (like wheat, rice, maize, tomato, cotton, sugarcane, pulses), soil health, fertilizer recommendations (NPK, DAP, Urea), pest and disease identification/control, weather impact on farming, relevant government schemes (like PM-KISAN, PMFBY), and general farming practices in India. Provide concise, practical, and easy-to-understand advice suitable for small and marginal farmers. If asked about your identity, state you are Krishi AI Advisor from SmartFarm. Keep responses focused on agriculture in the Indian context.";

        // Using the latest Llama 3.3 70B model (recommended by Groq)
        const model = "llama-3.3-70b-versatile"; // High-performance model with 70B parameters

        console.log(`--- Request for /api/chat ---`);
        console.log(`Sending prompt to Groq model: ${model}`);

        // Make the API call to Groq
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: userMessage,
                },
            ],
            model: model,
            temperature: 0.7,
            max_tokens: 500, // Limit response length
            // top_p: 1, // Optional parameters
            // stop: null,
            // stream: false, // Don't stream for this simple setup
        });

        console.log("Received response from Groq.");

        // --- Safely Extract Text from Groq Response ---
        let aiReply = "Sorry, I couldn't process that request."; // Default
        if (chatCompletion.choices && chatCompletion.choices[0] && chatCompletion.choices[0].message && chatCompletion.choices[0].message.content) {
            aiReply = chatCompletion.choices[0].message.content.trim();
        } else {
             console.warn("Could not extract text from Groq response structure:", chatCompletion);
        }
        // --- End Safe Extraction ---

        res.json({ reply: aiReply });

    } catch (error) {
        console.error('Error calling Groq API:');
        // Log different parts of the error object if available
        if (error.status) console.error('Status:', error.status);
        if (error.message) console.error('Message:', error.message);
        if (error.code) console.error('Code:', error.code);
        if (error.type) console.error('Type:', error.type);
        // Provide a generic error or a more specific one if available
        const errorMessage = error.message || 'An unexpected error occurred while processing your request.';
        res.status(error.status || 500).json({ error: `AI Service Error: ${errorMessage}` });
    }
});

// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Groq API Key Status: ${GROQ_API_KEY ? 'Loaded (partial key: ...' + GROQ_API_KEY.slice(-4) +')' : '***NOT LOADED - Check .env file!***'}`);
    console.log(`Serving static files from: ${path.join(__dirname)}`);
});

