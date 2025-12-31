import { Request } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { FoodLog } from "../models/foodLog.model";
import { ApiError } from "../utils/ApiError";

import config from "../config/db";

const genAI = new GoogleGenerativeAI(config.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const NutritionService = {
    async logFood(req: Request) {
        const userId = (req as any).user?.id;
        const { foodName, calories, protein, carbs, fat, mealType, date } = req.body;

        if (!userId) {
            throw new ApiError(401, "Unauthorized: User ID missing from token");
        }

        if (!foodName || !calories) {
            throw new ApiError(400, "Food name and calories are required");
        }

        const log = await FoodLog.create({
            userId,
            foodName,
            calories,
            protein,
            carbs,
            fat,
            mealType,
            date: date || new Date(),
        });

        return log;
    },

    async getHistory(req: Request) {
        const userId = (req as any).user?.id;
        if (!userId) throw new ApiError(401, "Unauthorized");

        const history = await FoodLog.find({ userId }).sort({ date: -1 });
        return history;
    },

    async scanFood(req: Request) {
        const { imageBase64 } = req.body;
        if (!imageBase64) throw new ApiError(400, "Image data is required");

        try {
            // Extract MIME type from the header
            const matches = imageBase64.match(/^data:(image\/\w+);base64,/);
            const mimeType = matches ? matches[1] : "image/jpeg";
            const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

            // User goal context (if provided)
            const userGoal = req.body.userGoal || "maintain health";

            const prompt = `Analyze this food image for a user whose goal is: "${userGoal}".
            
            Return a purely valid JSON object (NO markdown) with this exact structure:
            {
              "items": [
                { 
                  "name": "string (e.g. Grilled Chicken)", 
                  "portion": "string (e.g. 150g or 1 cup)", 
                  "calories": number, 
                  "protein": number (g), 
                  "carbs": number (g), 
                  "fat": number (g),
                  "confidence": "HIGH" | "MEDIUM" | "LOW"
                }
              ],
              "totalCalories": number,
              "totalMacros": { "protein": number, "carbs": number, "fat": number },
              "goalAnalysis": {
                "score": number (1-5),
                "feedback": "string (short actionable advice based on user goal)"
              }
            }
            
            Ensure the nutrition values are reasonable estimates.`;

            const result = await model.generateContent([
                prompt,
                {
                    inlineData: {
                        data: base64Data,
                        mimeType: mimeType,
                    },
                },
            ]);

            const response = await result.response;
            let text = response.text();

            // Clean markdown
            text = text.replace(/```json/g, "").replace(/```/g, "").trim();

            const analysis = JSON.parse(text);
            return analysis;
        } catch (error: any) {
            console.error("Gemini AI Error:", error?.response?.data || error.message || error);
            throw new ApiError(500, `Failed to analyze food image: ${error.message || "Unknown error"}`);
        }
    },
};
