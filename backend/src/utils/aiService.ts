// backend/src/utils/aiService.ts

import { OpenAI } from 'openai';
import 'dotenv/config'; 

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export const getAIResponse = async (message: string): Promise<string> => {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY tidak ditemukan di .env. Pastikan sudah diatur.");
    }
    
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: "You are a helpful and friendly chatbot assistant." },
                { role: "user", content: message }
            ],
            max_tokens: 150,
        });

        const aiText = completion.choices[0].message?.content?.trim() || "Maaf, saya tidak bisa merespons saat ini.";
        return aiText;
    } catch (error) {
        console.error("Error calling OpenAI API:", error);
        throw new Error("Gagal berkomunikasi dengan layanan AI. Cek kunci API dan koneksi.");
    }
};