// backend/src/controllers/chatController.ts

import { Request, Response } from 'express';
import { getAIResponse } from '../utils/aiService'; 

interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}
export const chatHandler = async (req: Request, res: Response<ApiResponse<string>>) => {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
        return res.status(400).json({ success: false, error: "Input 'message' tidak valid atau kosong." });
    }

    try {
    
        const aiResponse = await getAIResponse(message);
      
        return res.status(200).json({ success: true, data: aiResponse });
    } catch (err: any) {
        const errorMessage = err.message || "Terjadi kesalahan server saat memproses AI.";
        console.error("Chat Controller Error:", err.message);
        return res.status(500).json({ success: false, error: errorMessage });
    }
};