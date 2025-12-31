import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, Camera, Utensils, Search, Flame, Beef, Wheat, Droplets, Trophy, Plus } from "lucide-react";
import { NutritionApi } from "@/api/nutrition.api";
import { UserApi } from "@/api/user.api";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";
import { calculateNutritionPlan } from "@/utils/nutritionCalculations";

interface DailyMacros {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}

interface FoodResult {
    code: string;
    product_name: string;
    brands: string;
    nutriments: {
        "energy-kcal_100g"?: number;
        proteins_100g?: number;
        carbohydrates_100g?: number;
        fat_100g?: number;
        sugars_100g?: number;
        fiber_100g?: number;
    };
}

export default function CalorieTracker() {
    const [activeTab, setActiveTab] = useState<"manual" | "scan">("manual");
    const [loading, setLoading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [dailyTotals, setDailyTotals] = useState<DailyMacros>({ calories: 0, protein: 0, carbs: 0, fat: 0 });
    const [targetGoals, setTargetGoals] = useState<DailyMacros>({ calories: 2000, protein: 150, carbs: 200, fat: 65 });
    const [isGoalSheetOpen, setIsGoalSheetOpen] = useState(false);

    // Goal Form State
    const [goalForm, setGoalForm] = useState({
        weight: "",
        height: "",
        age: "",
        gender: "male",
        activityLevel: "moderate",
        goal: "maintain",
        targetCalories: "2000",
        targetProtein: "150",
        targetCarbs: "200",
        targetFat: "65",
        pace: "moderate",
    });

    // Search State
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<FoodResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showResults, setShowResults] = useState(false);

    // Manual Entry State
    const [manualForm, setManualForm] = useState({
        foodName: "",
        calories: "",
        protein: "",
        carbs: "",
        fat: "",
        mealType: "snack"
    });


    // Scan State
    const [scanResult, setScanResult] = useState<any>(null);
    const [scanItems, setScanItems] = useState<any[]>([]);
    const [scanMealType, setScanMealType] = useState("snack");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        await Promise.all([fetchDailyTotals(), fetchUserGoals()]);
    };

    const fetchUserGoals = async () => {
        try {
            const user = await UserApi.getProfile();
            if (user.dailyGoals) {
                setTargetGoals(user.dailyGoals);
                setGoalForm({
                    ...goalForm,
                    weight: user.weight?.toString() || "",
                    height: user.height?.toString() || "",
                    age: user.age?.toString() || "",
                    gender: user.gender || "male",
                    activityLevel: user.activityLevel || "moderate",
                    goal: user.goal || "maintain",
                    targetCalories: user.dailyGoals.calories.toString(),
                    targetProtein: user.dailyGoals.protein.toString(),
                    targetCarbs: user.dailyGoals.carbs.toString(),
                    targetFat: user.dailyGoals.fat.toString(),
                });
            }
        } catch (error) {
            console.error("Failed to fetch user goals:", error);
        }
    };

    const fetchDailyTotals = async () => {
        try {
            const history = await NutritionApi.getHistory();
            const today = new Date().toDateString();
            const todaysLogs = history.filter((log: any) => new Date(log.date).toDateString() === today);

            const totals = todaysLogs.reduce((acc: DailyMacros, log: any) => ({
                calories: acc.calories + (log.calories || 0),
                protein: acc.protein + (log.protein || 0),
                carbs: acc.carbs + (log.carbs || 0),
                fat: acc.fat + (log.fat || 0),
            }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

            setDailyTotals(totals);
        } catch (error) {
            console.error("Failed to fetch history:", error);
        }
    };

    // Debounce search
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (searchQuery.length >= 2) {
                performSearch(searchQuery);
            } else {
                setSearchResults([]);
                setShowResults(false);
            }
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [searchQuery]);


    const performSearch = async (query: string) => {
        setIsSearching(true);
        try {
            const response = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=10`);
            const data = await response.json();
            if (data.products) {
                setSearchResults(data.products);
                setShowResults(true);
            }
        } catch (error) {
            console.error("Search failed:", error);
        } finally {
            setIsSearching(false);
        }
    };

    const handleSelectFood = (food: FoodResult) => {
        setManualForm({
            ...manualForm,
            foodName: `${food.product_name} (${food.brands || 'Generic'})`,
            calories: food.nutriments["energy-kcal_100g"] ? Math.round(food.nutriments["energy-kcal_100g"]).toString() : "",
            protein: food.nutriments.proteins_100g ? Math.round(food.nutriments.proteins_100g).toString() : "",
            carbs: food.nutriments.carbohydrates_100g ? Math.round(food.nutriments.carbohydrates_100g).toString() : "",
            fat: food.nutriments.fat_100g ? Math.round(food.nutriments.fat_100g).toString() : "",
        });
        setSearchQuery("");
        setShowResults(false);
    };

    const handleManualSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await NutritionApi.logFood({
                ...manualForm,
                calories: Number(manualForm.calories),
                protein: Number(manualForm.protein),
                carbs: Number(manualForm.carbs),
                fat: Number(manualForm.fat),
                date: new Date(),
                mealType: manualForm.mealType
            });
            toast.success("Meal logged successfully!");
            setManualForm({ foodName: "", calories: "", protein: "", carbs: "", fat: "", mealType: "snack" });
            fetchDailyTotals(); // Refresh totals
        } catch (error) {
            toast.error("Failed to log meal. Please try again.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCalculate = () => {
        if (!goalForm.age || !goalForm.height || !goalForm.weight) {
            toast.error("Please fill in your age, height, and weight to calculate.");
            return;
        }

        const stats = {
            gender: goalForm.gender as any,
            age: Number(goalForm.age),
            height: Number(goalForm.height),
            weight: Number(goalForm.weight),
            activityLevel: goalForm.activityLevel as any,
            goal: goalForm.goal as any,
            pace: goalForm.pace as any
        };

        const result = calculateNutritionPlan(stats);

        setGoalForm({
            ...goalForm,
            targetCalories: result.calories.toString(),
            targetProtein: result.protein.toString(),
            targetCarbs: result.carbs.toString(),
            targetFat: result.fat.toString()
        });
        toast.info("Targets updated based on your profile!");
    };

    const handleSaveGoals = async () => {
        try {
            const updatedGoals = {
                calories: Number(goalForm.targetCalories),
                protein: Number(goalForm.targetProtein),
                carbs: Number(goalForm.targetCarbs),
                fat: Number(goalForm.targetFat),
            }
            await UserApi.updateGoals({
                weight: Number(goalForm.weight),
                height: Number(goalForm.height),
                age: Number(goalForm.age),
                gender: goalForm.gender as any,
                activityLevel: goalForm.activityLevel as any,
                goal: goalForm.goal as any,
                dailyGoals: updatedGoals
            });
            setTargetGoals(updatedGoals);
            setIsGoalSheetOpen(false);
            toast.success("Goals updated!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to update goals");
        }
    };

    const calculateProgress = (current: number, target: number) => {
        if (!target) return 0;
        return Math.min(100, Math.max(0, (current / target) * 100));
    };

    const getFoodTag = (food: FoodResult) => {
        const protein = food.nutriments.proteins_100g || 0;
        const carbs = food.nutriments.carbohydrates_100g || 0;
        // const fats = food.nutriments.fat_100g || 0;
        const cals = food.nutriments["energy-kcal_100g"] || 0;

        if (cals < 50) return { label: "Low Calorie", color: "bg-green-100 text-green-700" };
        if (protein > 15) return { label: "High Protein", color: "bg-blue-100 text-blue-700" };
        if (carbs < 10 && protein > 10) return { label: "Keto Friendly", color: "bg-purple-100 text-purple-700" };

        return null;
    }

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            toast.error("File is too large. Please upload an image smaller than 5MB.");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64String = reader.result as string;
            setAnalyzing(true);
            try {
                toast.info("Analyzing food image with AI...");
                const result = await NutritionApi.scanFood(base64String, goalForm.goal);

                // Set the result and the editable items
                setScanResult(result);
                setScanItems(result.items || []);

                setActiveTab("scan");
                toast.success("Analysis complete! Review details and save.");
            } catch (error) {
                toast.error("Failed to analyze image. Please try again.");
                console.error(error);
            } finally {
                setAnalyzing(false);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleLogScan = async () => {
        setLoading(true);
        try {
            await Promise.all(scanItems.map(item =>
                NutritionApi.logFood({
                    foodName: item.name,
                    calories: Number(item.calories),
                    protein: Number(item.protein),
                    carbs: Number(item.carbs),
                    fat: Number(item.fat),
                    date: new Date(),
                    mealType: scanMealType
                })
            ));

            toast.success("All items logged successfully!");
            setScanItems([]);
            setScanResult(null);
            fetchDailyTotals();
        } catch (error) {
            console.error("Failed to log scan items", error);
            toast.error("Failed to log some items");
        } finally {
            setLoading(false);
        }
    };

    // Update individual item in scan list
    const updateScanItem = (index: number, field: string, value: string | number) => {
        const newItems = [...scanItems];
        newItems[index] = { ...newItems[index], [field]: value };
        setScanItems(newItems);
    };

    // Remove item from scan list
    const removeScanItem = (index: number) => {
        const newItems = scanItems.filter((_, i) => i !== index);
        setScanItems(newItems);
    };

    const addScanItem = () => {
        setScanItems([...scanItems, { name: "", portion: "", calories: "", protein: "", carbs: "", fat: "", confidence: "MANUAL" }]);
    };

    return (
        <div className="p-6 space-y-6 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Calorie Tracker</h1>
                    <p className="text-muted-foreground">Log your meals, track macros, and stay on target.</p>
                </div>
                <Sheet open={isGoalSheetOpen} onOpenChange={setIsGoalSheetOpen}>
                    <SheetTrigger asChild>
                        <Button variant="outline" className="gap-2">
                            <Trophy className="w-4 h-4" /> Set Goals
                        </Button>
                    </SheetTrigger>
                    <SheetContent className="overflow-y-auto w-full sm:max-w-md p-0 gap-0">
                        <div className="p-6 bg-slate-50 dark:bg-slate-900 border-b">
                            <SheetHeader>
                                <SheetTitle className="flex items-center gap-2 text-xl">
                                    <Trophy className="w-5 h-5 text-primary" />
                                    Goal Calculator
                                </SheetTitle>
                                <SheetDescription>
                                    Configure your profile to generate a personalized nutrition plan.
                                </SheetDescription>
                            </SheetHeader>
                        </div>

                        <div className="p-6 space-y-8">
                            {/* Step 1: Bio */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">1</div>
                                    <h3 className="font-semibold text-sm uppercase tracking-wide">Your Profile</h3>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-muted-foreground">Gender</Label>
                                        <select
                                            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                                            value={goalForm.gender}
                                            onChange={e => setGoalForm({ ...goalForm, gender: e.target.value })}
                                        >
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-muted-foreground">Age</Label>
                                        <div className="relative">
                                            <Input
                                                value={goalForm.age}
                                                onChange={e => setGoalForm({ ...goalForm, age: e.target.value })}
                                                type="number"
                                                className="h-9"
                                            />
                                            <span className="absolute right-3 top-2.5 text-xs text-muted-foreground pointer-events-none">yrs</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-muted-foreground">Weight</Label>
                                        <div className="relative">
                                            <Input
                                                value={goalForm.weight}
                                                onChange={e => setGoalForm({ ...goalForm, weight: e.target.value })}
                                                type="number"
                                                className="h-9"
                                            />
                                            <span className="absolute right-3 top-2.5 text-xs text-muted-foreground pointer-events-none">kg</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-muted-foreground">Height</Label>
                                        <div className="relative">
                                            <Input
                                                value={goalForm.height}
                                                onChange={e => setGoalForm({ ...goalForm, height: e.target.value })}
                                                type="number"
                                                className="h-9"
                                            />
                                            <span className="absolute right-3 top-2.5 text-xs text-muted-foreground pointer-events-none">cm</span>
                                        </div>
                                    </div>
                                    <div className="col-span-2 space-y-1.5">
                                        <Label className="text-xs text-muted-foreground">Activity Level</Label>
                                        <select
                                            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                                            value={goalForm.activityLevel}
                                            onChange={e => setGoalForm({ ...goalForm, activityLevel: e.target.value })}
                                        >
                                            <option value="sedentary">Sedentary (Little to no exercise)</option>
                                            <option value="lightly_active">Lightly Active (1-3 days/week)</option>
                                            <option value="moderately_active">Moderately Active (3-5 days/week)</option>
                                            <option value="very_active">Very Active (6-7 days/week)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Step 2: Goal */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">2</div>
                                    <h3 className="font-semibold text-sm uppercase tracking-wide">Objective</h3>
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <Label className="text-xs text-muted-foreground mb-1.5 block">Primary Goal</Label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {['lose_weight', 'maintain', 'gain_muscle'].map((g) => (
                                                <button
                                                    key={g}
                                                    type="button"
                                                    onClick={() => setGoalForm({ ...goalForm, goal: g })}
                                                    className={`px-2 py-2 text-xs font-medium rounded-md border transition-all ${goalForm.goal === g
                                                        ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                                                        : 'bg-background hover:bg-muted text-muted-foreground border-input'
                                                        }`}
                                                >
                                                    {g === 'lose_weight' ? 'Lose Fat' : g === 'gain_muscle' ? 'Build Muscle' : 'Maintain'}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {goalForm.goal !== 'maintain' && (
                                        <div className="animate-in fade-in slide-in-from-top-1 duration-300">
                                            <Label className="text-xs text-muted-foreground mb-1.5 block">Pace</Label>
                                            <select
                                                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                                                value={goalForm.pace}
                                                onChange={e => setGoalForm({ ...goalForm, pace: e.target.value })}
                                            >
                                                <option value="mild">Mild (Sustainable)</option>
                                                <option value="moderate">Moderate (Recommended)</option>
                                                <option value="aggressive">Aggressive (Hard)</option>
                                            </select>
                                        </div>
                                    )}

                                    <Button onClick={handleCalculate} className="w-full mt-2 group" size="sm">
                                        <Flame className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                                        Calculate Optimal Plan
                                    </Button>
                                </div>
                            </div>

                            {/* Step 3: Result Preview */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">3</div>
                                    <h3 className="font-semibold text-sm uppercase tracking-wide">Your Plan</h3>
                                </div>
                                <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-5 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-3 opacity-10">
                                        <Trophy className="w-24 h-24" />
                                    </div>

                                    <div className="relative z-10 text-center mb-6">
                                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Daily Target</span>
                                        <div className="flex items-baseline justify-center gap-1 mt-1">
                                            <Input
                                                value={goalForm.targetCalories}
                                                onChange={e => setGoalForm({ ...goalForm, targetCalories: e.target.value })}
                                                className="h-12 w-32 text-center text-3xl font-extrabold bg-transparent border-0 shadow-none p-0 focus-visible:ring-0"
                                            />
                                            <span className="text-sm font-medium text-muted-foreground">kcal</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3 relative z-10 bg-background/60 backdrop-blur-sm rounded-lg p-3 border border-border/50">
                                        <div className="text-center space-y-1">
                                            <div className="text-[10px] uppercase font-bold text-blue-600">Protein</div>
                                            <div className="flex items-center justify-center">
                                                <Input
                                                    value={goalForm.targetProtein}
                                                    onChange={e => setGoalForm({ ...goalForm, targetProtein: e.target.value })}
                                                    className="h-7 w-16 text-center text-sm font-bold bg-transparent border-0 p-0 focus-visible:ring-0"
                                                />
                                                <span className="text-xs text-muted-foreground text-[10px]">g</span>
                                            </div>
                                        </div>
                                        <div className="text-center space-y-1 border-l border-border/50">
                                            <div className="text-[10px] uppercase font-bold text-amber-600">Carbs</div>
                                            <div className="flex items-center justify-center">
                                                <Input
                                                    value={goalForm.targetCarbs}
                                                    onChange={e => setGoalForm({ ...goalForm, targetCarbs: e.target.value })}
                                                    className="h-7 w-16 text-center text-sm font-bold bg-transparent border-0 p-0 focus-visible:ring-0"
                                                />
                                                <span className="text-xs text-muted-foreground text-[10px]">g</span>
                                            </div>
                                        </div>
                                        <div className="text-center space-y-1 border-l border-border/50">
                                            <div className="text-[10px] uppercase font-bold text-rose-600">Fat</div>
                                            <div className="flex items-center justify-center">
                                                <Input
                                                    value={goalForm.targetFat}
                                                    onChange={e => setGoalForm({ ...goalForm, targetFat: e.target.value })}
                                                    className="h-7 w-16 text-center text-sm font-bold bg-transparent border-0 p-0 focus-visible:ring-0"
                                                />
                                                <span className="text-xs text-muted-foreground text-[10px]">g</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-slate-50 dark:bg-slate-900 border-t">
                            <Button onClick={handleSaveGoals} className="w-full h-11 text-base shadow-lg hover:shadow-xl transition-all">Save & Start Tracking</Button>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            {/* Daily Totals Summary with Progress */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-primary/5 border-primary/20 relative overflow-hidden">
                    <div className="absolute top-0 left-0 bottom-0 bg-primary/10 transition-all duration-500" style={{ width: `${calculateProgress(dailyTotals.calories, targetGoals.calories)}%` }} />
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center relative z-10">
                        <Flame className="w-8 h-8 text-primary mb-2" />
                        <div className="text-2xl font-bold text-primary">
                            {Math.round(dailyTotals.calories)} <span className="text-sm text-muted-foreground font-normal">/ {targetGoals.calories}</span>
                        </div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Calories</p>
                    </CardContent>
                </Card>
                <Card className="relative overflow-hidden">
                    <div className="absolute top-0 left-0 bottom-0 bg-blue-100 transition-all duration-500" style={{ width: `${calculateProgress(dailyTotals.protein, targetGoals.protein)}%` }} />
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center relative z-10">
                        <Beef className="w-8 h-8 text-blue-500 mb-2" />
                        <div className="text-2xl font-bold">
                            {Math.round(dailyTotals.protein)}g <span className="text-sm text-muted-foreground font-normal">/ {targetGoals.protein}</span>
                        </div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Protein</p>
                    </CardContent>
                </Card>
                <Card className="relative overflow-hidden">
                    <div className="absolute top-0 left-0 bottom-0 bg-amber-100 transition-all duration-500" style={{ width: `${calculateProgress(dailyTotals.carbs, targetGoals.carbs)}%` }} />
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center relative z-10">
                        <Wheat className="w-8 h-8 text-amber-500 mb-2" />
                        <div className="text-2xl font-bold">
                            {Math.round(dailyTotals.carbs)}g <span className="text-sm text-muted-foreground font-normal">/ {targetGoals.carbs}</span>
                        </div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Carbs</p>
                    </CardContent>
                </Card>
                <Card className="relative overflow-hidden">
                    <div className="absolute top-0 left-0 bottom-0 bg-rose-100 transition-all duration-500" style={{ width: `${calculateProgress(dailyTotals.fat, targetGoals.fat)}%` }} />
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center relative z-10">
                        <Droplets className="w-8 h-8 text-rose-500 mb-2" />
                        <div className="text-2xl font-bold">
                            {Math.round(dailyTotals.fat)}g <span className="text-sm text-muted-foreground font-normal">/ {targetGoals.fat}</span>
                        </div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Fat</p>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 w-full max-w-md p-1 bg-muted rounded-xl mx-auto md:mx-0">
                <button
                    onClick={() => setActiveTab("manual")}
                    className={`flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${activeTab === "manual"
                        ? "bg-white dark:bg-slate-900 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    <Utensils className="w-4 h-4" />
                    Manual Entry
                </button>
                <button
                    onClick={() => setActiveTab("scan")}
                    className={`flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${activeTab === "scan"
                        ? "bg-white dark:bg-slate-900 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    <Camera className="w-4 h-4" />
                    Scan Meal
                </button>
            </div>

            <div className="mt-6">
                {activeTab === "manual" ? (
                    <Card className="border-border/50 shadow-sm">
                        <CardHeader>
                            <CardTitle>Manual Entry</CardTitle>
                            <CardDescription>Search for a food or enter details manually.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleManualSubmit} className="space-y-4">
                                <div className="grid gap-2 relative">
                                    <Label htmlFor="searchFood">Search Food Database</Label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="searchFood"
                                            placeholder="Type to search (e.g. 'Paneer', 'Pancake')..."
                                            className="pl-9"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            autoComplete="off"
                                        />
                                        {isSearching && (
                                            <div className="absolute right-3 top-3">
                                                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Search Results Dropdown */}
                                    {showResults && searchResults.length > 0 && (
                                        <div className="absolute z-10 top-[70px] left-0 right-0 bg-popover border rounded-md shadow-lg max-h-60 overflow-y-auto">
                                            {searchResults.map((food) => {
                                                const tag = getFoodTag(food);
                                                return (
                                                    <button
                                                        key={food.code}
                                                        type="button"
                                                        className="w-full text-left px-4 py-3 hover:bg-muted text-sm transition-colors flex justify-between items-center border-b last:border-0"
                                                        onClick={() => handleSelectFood(food)}
                                                    >
                                                        <div className="flex flex-col">
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-medium text-foreground">{food.product_name}</span>
                                                                {tag && (
                                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${tag.color}`}>
                                                                        {tag.label}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <span className="text-muted-foreground text-xs">{food.brands}</span>
                                                        </div>
                                                        {food.nutriments && (
                                                            <div className="text-right">
                                                                <div className="font-semibold text-primary">
                                                                    {Math.round(food.nutriments["energy-kcal_100g"] || 0)} kcal
                                                                </div>
                                                                <div className="text-xs text-muted-foreground">
                                                                    P: {Math.round(food.nutriments.proteins_100g || 0)}g
                                                                </div>
                                                            </div>
                                                        )}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    )}
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="foodName">Food Name</Label>
                                    <Input
                                        id="foodName"
                                        placeholder="e.g., Grilled Chicken Salad"
                                        value={manualForm.foodName}
                                        onChange={(e) => setManualForm({ ...manualForm, foodName: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="calories">Calories</Label>
                                        <Input
                                            id="calories"
                                            type="number"
                                            placeholder="kcal"
                                            value={manualForm.calories}
                                            onChange={(e) => setManualForm({ ...manualForm, calories: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="protein">Protein (g)</Label>
                                        <Input
                                            id="protein"
                                            type="number"
                                            placeholder="g"
                                            value={manualForm.protein}
                                            onChange={(e) => setManualForm({ ...manualForm, protein: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="carbs">Carbs (g)</Label>
                                        <Input
                                            id="carbs"
                                            type="number"
                                            placeholder="g"
                                            value={manualForm.carbs}
                                            onChange={(e) => setManualForm({ ...manualForm, carbs: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="fat">Fat (g)</Label>
                                        <Input
                                            id="fat"
                                            type="number"
                                            placeholder="g"
                                            value={manualForm.fat}
                                            onChange={(e) => setManualForm({ ...manualForm, fat: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <Button type="submit" className="w-full md:w-auto" disabled={loading}>
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Log Meal
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="border-border/50 shadow-sm">
                        <CardHeader>
                            <CardTitle>AI Meal Scanner</CardTitle>
                            <CardDescription>Take a photo of your food to instantly analyze calories and macros.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {/* Render AI Result OR Upload Area */}
                            {scanResult ? (
                                <div className="space-y-6 animate-in fade-in duration-500">
                                    {/* Goal Anaylsis */}
                                    {scanResult.goalAnalysis && (
                                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 p-4 rounded-lg flex items-start gap-3">
                                            <div className="bg-blue-100 text-blue-600 dark:bg-blue-700 dark:text-blue-100 p-2 rounded-full">
                                                <Trophy className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-blue-900 dark:text-blue-100">AI Dietitian Feedback</h4>
                                                <div className="flex items-center gap-1 mb-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Flame key={i} className={`w-3 h-3 ${i < (scanResult.goalAnalysis.score || 0) ? "text-orange-500 fill-orange-500" : "text-gray-300"}`} />
                                                    ))}
                                                    <span className="text-xs font-medium ml-2 opacity-70">Score: {scanResult.goalAnalysis.score}/5</span>
                                                </div>
                                                <p className="text-sm text-blue-800 dark:text-blue-200">{scanResult.goalAnalysis.feedback}</p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Items List */}
                                    <div className="space-y-3">
                                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Detected Items ({scanItems.length})</h3>
                                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                                <select
                                                    className="flex h-8 rounded-md border border-input bg-background px-2 py-1 text-xs shadow-sm focus:border-primary focus:outline-none"
                                                    value={scanMealType}
                                                    onChange={(e) => setScanMealType(e.target.value)}
                                                >
                                                    <option value="breakfast">Breakfast</option>
                                                    <option value="lunch">Lunch</option>
                                                    <option value="dinner">Dinner</option>
                                                    <option value="snack">Snack</option>
                                                </select>
                                                <Button size="sm" variant="ghost" className="h-8 gap-1" onClick={addScanItem}>
                                                    <Plus className="w-4 h-4" /> Add Item
                                                </Button>
                                            </div>
                                        </div>
                                        {scanItems.map((item, index) => (
                                            <div key={index} className="flex flex-col md:flex-row gap-4 p-3 border rounded-lg bg-card/50 hover:bg-card transition-colors relative group">
                                                <div className="flex-1 space-y-2">
                                                    <div className="flex gap-2">
                                                        <Input
                                                            value={item.name}
                                                            onChange={(e) => updateScanItem(index, 'name', e.target.value)}
                                                            className="font-medium h-9 flex-1"
                                                            placeholder="Item name"
                                                        />
                                                        {item.confidence && (
                                                            <div className={`text-[10px] px-2 py-1 rounded-full border self-center font-medium ${item.confidence === 'HIGH' ? 'bg-green-100 text-green-700 border-green-200' :
                                                                item.confidence === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                                                                    'bg-red-100 text-red-700 border-red-200'
                                                                }`}>
                                                                {item.confidence}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <Input
                                                        value={item.portion}
                                                        onChange={(e) => updateScanItem(index, 'portion', e.target.value)}
                                                        className="text-xs h-7 text-muted-foreground w-full md:w-32"
                                                        placeholder="Portion"
                                                    />
                                                </div>
                                                <div className="grid grid-cols-4 gap-2 text-center w-full md:w-auto">
                                                    <div>
                                                        <Label className="text-[10px]">Cals</Label>
                                                        <Input
                                                            type="number"
                                                            value={item.calories}
                                                            onChange={(e) => updateScanItem(index, 'calories', e.target.value)}
                                                            className="h-8 w-16 text-center text-xs"
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label className="text-[10px]">Prot</Label>
                                                        <Input
                                                            type="number"
                                                            value={item.protein}
                                                            onChange={(e) => updateScanItem(index, 'protein', e.target.value)}
                                                            className="h-8 w-14 text-center text-xs"
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label className="text-[10px]">Carb</Label>
                                                        <Input
                                                            type="number"
                                                            value={item.carbs}
                                                            onChange={(e) => updateScanItem(index, 'carbs', e.target.value)}
                                                            className="h-8 w-14 text-center text-xs"
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label className="text-[10px]">Fat</Label>
                                                        <Input
                                                            type="number"
                                                            value={item.fat}
                                                            onChange={(e) => updateScanItem(index, 'fat', e.target.value)}
                                                            className="h-8 w-14 text-center text-xs"
                                                        />
                                                    </div>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-destructive hover:text-destructive/80 self-start md:self-center"
                                                    onClick={() => removeScanItem(index)}
                                                >
                                                    <span className="sr-only">Remove</span>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                </Button>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3 pt-4">
                                        <Button className="flex-1 gap-2" onClick={handleLogScan} disabled={loading}>
                                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Utensils className="w-4 h-4" />}
                                            Add to Today's Log
                                        </Button>
                                        <Button variant="outline" className="flex-1 text-muted-foreground" onClick={() => { setScanResult(null); setScanItems([]); }}>
                                            Discard
                                        </Button>
                                    </div>
                                    <p className="text-[10px] text-center text-muted-foreground">
                                        Nutrition values are AI-based estimates and may vary. Please review before saving.
                                    </p>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-10 bg-slate-50 dark:bg-slate-900/50">
                                    {analyzing ? (
                                        <div className="flex flex-col items-center animate-pulse">
                                            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                                                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                                            </div>
                                            <h3 className="text-lg font-semibold mb-2">Analyzing...</h3>
                                            <p className="text-muted-foreground text-sm">Identifying food and calculating macros.</p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                                <Camera className="w-8 h-8 text-primary" />
                                            </div>
                                            <h3 className="text-lg font-semibold mb-2">Upload or Take Photo</h3>
                                            <p className="text-muted-foreground text-center text-sm mb-6 max-w-sm">
                                                Use your camera to snap a picture of your meal, or upload an existing photo from your gallery.
                                            </p>
                                            <div className="flex gap-3">
                                                <Button variant="outline" className="gap-2" onClick={() => document.getElementById('camera-input')?.click()}>
                                                    <Camera className="w-4 h-4" />
                                                    Use Camera
                                                </Button>
                                                <Input
                                                    type="file"
                                                    accept="image/*"
                                                    capture="environment"
                                                    className="hidden"
                                                    id="camera-input"
                                                    onChange={handleFileUpload}
                                                />

                                                <Button asChild>
                                                    <label htmlFor="file-upload" className="cursor-pointer gap-2">
                                                        Upload Photo
                                                    </label>
                                                </Button>
                                                <Input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    id="file-upload"
                                                    onChange={handleFileUpload}
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                        </CardContent>
                    </Card>
                )}
            </div>
        </div >
    );
}
