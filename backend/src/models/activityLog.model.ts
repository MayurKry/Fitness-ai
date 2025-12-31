import mongoose, { Schema, Document } from "mongoose";

export interface IActivityLog extends Document {
    userId: string;
    activityName: string;
    duration: number; // in minutes
    caloriesBurned: number;
    date: Date;
}

const activityLogSchema = new Schema<IActivityLog>(
    {
        userId: { type: String, required: true },
        activityName: { type: String, required: true },
        duration: { type: Number, required: true },
        caloriesBurned: { type: Number, required: true },
        date: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export const ActivityLog = mongoose.model<IActivityLog>("ActivityLog", activityLogSchema);
