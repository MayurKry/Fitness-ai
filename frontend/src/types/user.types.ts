export interface User {
  id: number; // or string if purely from backend, but kept as number for compatibility if needed. Backend uses _id (string).
  _id?: string;
  firstName: string;
  lastName: string;
  email: string;
  weight?: number;
  height?: number;
  age?: number;
  gender?: "male" | "female" | "other";
  activityLevel?: "sedentary" | "light" | "moderate" | "active" | "very_active";
  goal?: "lose_weight" | "maintain" | "gain_muscle";
  dailyGoals?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  [key: string]: any;
}
