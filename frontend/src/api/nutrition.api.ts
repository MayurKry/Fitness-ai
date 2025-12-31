import axiosInstance from "./axiosInstance";

export const NutritionApi = {
    logFood: async (data: any) => {
        const response = await axiosInstance.post("/nutrition/log", data);
        return response.data.data;
    },

    getHistory: async () => {
        const response = await axiosInstance.get("/nutrition/history");
        return response.data.data;
    },

    scanFood: async (imageBase64: string, userGoal?: string) => {
        const response = await axiosInstance.post("/nutrition/scan", { imageBase64, userGoal });
        return response.data.data;
    },
};
