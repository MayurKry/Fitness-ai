import mongoose, { Schema, Document } from "mongoose";

export interface IFoodLog extends Document {
    userId: mongoose.Types.ObjectId;
    foodName: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    imageUrl?: string;
    date: Date;
    mealType: "breakfast" | "lunch" | "dinner" | "snack";
    createdAt: Date;
    updatedAt: Date;
}

const FoodLogSchema: Schema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        foodName: { type: String, required: true },
        calories: { type: Number, required: true },
        protein: { type: Number, default: 0 },
        carbs: { type: Number, default: 0 },
        fat: { type: Number, default: 0 },
        imageUrl: { type: String },
        date: { type: Date, default: Date.now },
        mealType: {
            type: String,
            enum: ["breakfast", "lunch", "dinner", "snack"],
            default: "snack",
        },
    },
    { timestamps: true }
);

export const FoodLog = mongoose.model<IFoodLog>("FoodLog", FoodLogSchema);
