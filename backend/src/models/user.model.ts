import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  password: string;
  refreshToken?: string;
  weight?: number;
  height?: number;
  age?: number;
  gender?: "male" | "female" | "other";
  activityLevel?: "sedentary" | "light" | "moderate" | "active" | "very_active";
  goal?: "lose_weight" | "maintain" | "gain_muscle";
  dietaryPreferences?: string[];
  dailyGoals?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, default: "user" },
    password: { type: String, required: true },
    refreshToken: { type: String },
    // Fitness Profile
    weight: { type: Number }, // in kg
    height: { type: Number }, // in cm
    age: { type: Number },
    gender: { type: String, enum: ["male", "female", "other"] },
    activityLevel: { type: String, enum: ["sedentary", "light", "moderate", "active", "very_active"] },
    goal: { type: String, enum: ["lose_weight", "maintain", "gain_muscle"] },
    dietaryPreferences: { type: [String] }, // e.g., "vegan", "keto"
    // Calculated/Custom Goals
    dailyGoals: {
      calories: { type: Number, default: 2000 },
      protein: { type: Number, default: 150 }, // grams
      carbs: { type: Number, default: 200 }, // grams
      fat: { type: Number, default: 65 }, // grams
    },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<IUser>("User", userSchema);
