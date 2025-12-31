import { useEffect, useState } from "react";
import { NutritionApi } from "@/api/nutrition.api";
import { ActivityApi } from "@/api/activity.api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Flame, Utensils, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const ActivityLogs = () => {
    const [loading, setLoading] = useState(true);
    const [combinedLogs, setCombinedLogs] = useState<any[]>([]);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    // Log Activity State
    const [activityName, setActivityName] = useState("");
    const [duration, setDuration] = useState("");
    const [caloriesBurned, setCaloriesBurned] = useState("");

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        setLoading(true);
        try {
            const [foods, activities] = await Promise.all([
                NutritionApi.getHistory(),
                ActivityApi.getHistory(),
            ]);

            // Combine and sort by date descending
            const combined = [
                ...foods.map((f: any) => ({ ...f, type: "food", dateObj: new Date(f.date) })),
                ...activities.map((a: any) => ({ ...a, type: "activity", dateObj: new Date(a.date) })),
            ].sort((a, b) => b.dateObj.getTime() - a.dateObj.getTime());

            setCombinedLogs(combined);
        } catch (error) {
            console.error("Failed to fetch logs:", error);
            toast.error("Failed to load activity history");
        } finally {
            setLoading(false);
        }
    };

    const handleLogActivity = async () => {
        if (!activityName || !duration || !caloriesBurned) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            await ActivityApi.logActivity({
                activityName,
                duration: Number(duration),
                caloriesBurned: Number(caloriesBurned),
                date: new Date(),
            });
            toast.success("Workout logged successfully!");
            setActivityName("");
            setDuration("");
            setCaloriesBurned("");
            setIsSheetOpen(false);
            fetchLogs(); // Refresh
        } catch (error) {
            console.error("Failed to log activity:", error);
            toast.error("Failed to log activity");
        }
    };

    return (
        <div className="p-6 max-w-5xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                        Activity Diary
                    </h1>
                    <p className="text-muted-foreground mt-1">Track your nutrition and workouts in one place</p>
                </div>

                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        <Button className="gap-2">
                            <Flame className="w-4 h-4" /> Log Workout
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <SheetHeader>
                            <SheetTitle>Log Workout</SheetTitle>
                            <SheetDescription>
                                Enter the details of your physical activity.
                            </SheetDescription>
                        </SheetHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Activity Name</Label>
                                <Input
                                    placeholder="e.g. Running, Gym, Yoga"
                                    value={activityName}
                                    onChange={(e) => setActivityName(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Duration (mins)</Label>
                                    <Input
                                        type="number"
                                        placeholder="30"
                                        value={duration}
                                        onChange={(e) => setDuration(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Calories Burned</Label>
                                    <Input
                                        type="number"
                                        placeholder="200"
                                        value={caloriesBurned}
                                        onChange={(e) => setCaloriesBurned(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <SheetFooter>
                            <Button onClick={handleLogActivity}>Save Workout</Button>
                        </SheetFooter>
                    </SheetContent>
                </Sheet>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <Card className="border-none shadow-md bg-white/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CalendarDays className="w-5 h-5 text-primary" />
                            Timeline
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 text-muted-foreground">Loading history...</div>
                        ) : combinedLogs.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">No logs found yet. Start tracking today!</div>
                        ) : (
                            <div className="space-y-4">
                                {combinedLogs.map((log, index) => {
                                    const isFood = log.type === "food";
                                    return (
                                        <div
                                            key={`${log._id}-${index}`}
                                            className={`flex items-center p-4 rounded-xl border ${isFood ? "bg-green-50/50 border-green-100" : "bg-orange-50/50 border-orange-100"
                                                } transition-all hover:shadow-sm`}
                                        >
                                            <div
                                                className={`p-3 rounded-full mr-4 ${isFood ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"
                                                    }`}
                                            >
                                                {isFood ? <Utensils className="w-5 h-5" /> : <Flame className="w-5 h-5" />}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-semibold text-gray-900">
                                                            {isFood ? log.foodName : log.activityName}
                                                        </h4>
                                                        <p className="text-sm text-muted-foreground">
                                                            {log.dateObj.toLocaleString()} • {isFood ? log.mealType : `${log.duration} mins`}
                                                        </p>
                                                    </div>
                                                    <div className={`text-right font-medium ${isFood ? "text-green-600" : "text-orange-600"}`}>
                                                        {isFood ? "+" : "-"}
                                                        {isFood ? log.calories : log.caloriesBurned} kcal
                                                    </div>
                                                </div>
                                                {isFood && (
                                                    <div className="mt-2 text-xs text-muted-foreground flex gap-3">
                                                        <span className="bg-white/50 px-2 py-1 rounded">P: {log.protein}g</span>
                                                        <span className="bg-white/50 px-2 py-1 rounded">C: {log.carbs}g</span>
                                                        <span className="bg-white/50 px-2 py-1 rounded">F: {log.fat}g</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default ActivityLogs;
