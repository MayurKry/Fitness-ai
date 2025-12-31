import { useEffect, useState } from "react";
import { UserApi } from "@/api/user.api";
import { NutritionApi } from "@/api/nutrition.api";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Flame, Utensils, Dumbbell, ArrowRight, TrendingUp, Calendar } from "lucide-react";
import { ActivityApi } from "@/api/activity.api";

export default function UserHome() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [dailyStats, setDailyStats] = useState({
    consumedCalories: 0,
    burnedCalories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  });
  const [recentLogs, setRecentLogs] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [userData, nutritionHistory, activityHistory] = await Promise.all([
        UserApi.getProfile(),
        NutritionApi.getHistory(),
        ActivityApi.getHistory()
      ]);

      setUser(userData);

      // Calculate Daily Stats
      const today = new Date().toDateString();
      const todaysNutrition = nutritionHistory.filter((log: any) => new Date(log.date).toDateString() === today);
      const todaysActivity = activityHistory.filter((log: any) => new Date(log.date).toDateString() === today);

      const consumed = todaysNutrition.reduce((sum: number, item: any) => sum + (item.calories || 0), 0);
      const burned = todaysActivity.reduce((sum: number, item: any) => sum + (item.caloriesBurned || 0), 0);

      const protein = todaysNutrition.reduce((sum: number, item: any) => sum + (item.protein || 0), 0);
      const carbs = todaysNutrition.reduce((sum: number, item: any) => sum + (item.carbs || 0), 0);
      const fat = todaysNutrition.reduce((sum: number, item: any) => sum + (item.fat || 0), 0);

      setDailyStats({
        consumedCalories: Math.round(consumed),
        burnedCalories: Math.round(burned),
        protein: Math.round(protein),
        carbs: Math.round(carbs),
        fat: Math.round(fat)
      });

      // Combine for Recent Activity
      const combined = [
        ...nutritionHistory.map((f: any) => ({ ...f, type: "food", dateObj: new Date(f.date) })),
        ...activityHistory.map((a: any) => ({ ...a, type: "activity", dateObj: new Date(a.date) })),
      ].sort((a, b) => b.dateObj.getTime() - a.dateObj.getTime()).slice(0, 5); // Consistently top 5

      setRecentLogs(combined);

    } catch (error) {
      console.error("Dashboard fetch error:", error);
      // toast.error("Failed to load dashboard data"); // Suppress initial load errors to avoid spam
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  if (loading) {
    return <div className="p-8 flex items-center justify-center min-h-[50vh]"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;
  }

  const calorieGoal = user?.dailyGoals?.calories || 2000;
  const caloriesRemaining = calorieGoal - dailyStats.consumedCalories + dailyStats.burnedCalories;
  const progressPercent = Math.min(100, (dailyStats.consumedCalories / calorieGoal) * 100);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{getGreeting()}, {user?.name || "User"}!</h1>
          <p className="text-muted-foreground mt-1">Here's your daily breakdown.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild size="sm" variant="outline" className="gap-2">
            <Link to="/activity-logs">
              <TrendingUp className="w-4 h-4" /> View History
            </Link>
          </Button>
          <div className="text-sm font-medium bg-muted px-3 py-2 rounded-md border flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Calories Card - Main Focus */}
        <Card className="md:col-span-2 bg-gradient-to-br from-primary/10 via-background to-background relative overflow-hidden border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Calories Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="relative flex items-center justify-center w-32 h-32 md:w-40 md:h-40">
                {/* Simple Ring Chart substitute */}
                <svg className="transform -rotate-90 w-full h-full">
                  <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-muted/20" />
                  <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={`${progressPercent * 2.8} 280`} className="text-primary transition-all duration-1000 ease-out" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl md:text-4xl font-bold tracking-tighter">{caloriesRemaining}</span>
                  <span className="text-xs text-muted-foreground font-medium uppercase">Kcal Left</span>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-3 gap-4 w-full md:w-auto">
                <div className="space-y-1 text-center md:text-left">
                  <p className="text-xs text-muted-foreground flex items-center gap-1 justify-center md:justify-start"><Flame className="w-3 h-3" /> Goal</p>
                  <p className="text-xl font-bold">{calorieGoal}</p>
                </div>
                <div className="space-y-1 text-center md:text-left">
                  <p className="text-xs text-muted-foreground flex items-center gap-1 justify-center md:justify-start"><Utensils className="w-3 h-3" /> Food</p>
                  <p className="text-xl font-bold">{dailyStats.consumedCalories}</p>
                </div>
                <div className="space-y-1 text-center md:text-left">
                  <p className="text-xs text-muted-foreground flex items-center gap-1 justify-center md:justify-start"><Dumbbell className="w-3 h-3" /> Burned</p>
                  <p className="text-xl font-bold text-green-600">-{dailyStats.burnedCalories}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weight Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Weight</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user?.weight || "--"} <span className="text-sm font-normal text-muted-foreground">kg</span></div>
            <p className="text-xs text-muted-foreground mt-1">
              {user?.goal === "lose_weight" ? "Target: Lower" : user?.goal === "gain_muscle" ? "Target: Higher" : "Target: Maintain"}
            </p>
            <div className="mt-4 pt-4 border-t">
              <Button variant="ghost" className="w-full h-8 text-xs" asChild>
                <Link to="/userSetting">Update Weight</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Macros & Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Macro Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Macros</CardTitle>
            <CardDescription>Nutrient breakdown vs. targets</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-blue-600">Protein</span>
                <span className="text-muted-foreground">{dailyStats.protein} / {user?.dailyGoals?.protein || 150}g</span>
              </div>
              <div className="h-2 bg-blue-100 dark:bg-blue-900/20 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${Math.min(100, (dailyStats.protein / (user?.dailyGoals?.protein || 150)) * 100)}%` }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-amber-600">Carbs</span>
                <span className="text-muted-foreground">{dailyStats.carbs} / {user?.dailyGoals?.carbs || 200}g</span>
              </div>
              <div className="h-2 bg-amber-100 dark:bg-amber-900/20 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: `${Math.min(100, (dailyStats.carbs / (user?.dailyGoals?.carbs || 200)) * 100)}%` }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-rose-600">Fat</span>
                <span className="text-muted-foreground">{dailyStats.fat} / {user?.dailyGoals?.fat || 65}g</span>
              </div>
              <div className="h-2 bg-rose-100 dark:bg-rose-900/20 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 transition-all duration-500" style={{ width: `${Math.min(100, (dailyStats.fat / (user?.dailyGoals?.fat || 65)) * 100)}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="flex flex-col justify-center">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Button asChild size="lg" className="h-14 text-base relative overflow-hidden group">
              <Link to="/calorie-tracker">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
                <div className="flex items-center gap-3 relative z-10 w-full">
                  <div className="p-2 bg-background rounded-full text-primary">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between flex-1">
                    <div className="flex flex-col items-start">
                      <span className="font-semibold">Log a Meal</span>
                      <span className="text-xs font-normal opacity-80">Track calories & macros</span>
                    </div>
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </div>
                </div>
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg" className="h-14 text-base relative overflow-hidden group">
              <Link to="/activity-logs">
                <div className="flex items-center gap-3 relative z-10 w-full">
                  <div className="p-2 bg-muted rounded-full">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between flex-1">
                    <div className="flex flex-col items-start">
                      <span className="font-semibold">Log Workout</span>
                      <span className="text-xs font-normal text-muted-foreground">Track calories burned</span>
                    </div>
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </div>
                </div>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">Recent Activity</h2>
        </div>

        {recentLogs.length === 0 ? (
          <Card className="bg-muted/50 border-dashed">
            <CardContent className="flex flex-col items-center justify-center p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center mb-3 text-muted-foreground">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-muted-foreground">No activity today</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4">Start by logging your breakfast or a morning workout.</p>
              <Button asChild size="sm">
                <Link to="/calorie-tracker">Log First Meal</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3">
            {recentLogs.map((log, i) => (
              <Card key={i} className="hover:bg-muted/30 transition-colors">
                <div className="flex items-center p-4 gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${log.type === 'food' ? 'bg-primary/10 text-primary' : 'bg-orange-100 text-orange-600'}`}>
                    {log.type === 'food' ? <Utensils className="w-5 h-5" /> : <Flame className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{log.type === 'food' ? log.foodName : log.activityName}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(log.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {log.type === 'food' ? log.mealType : `${log.duration} min`}
                    </p>
                  </div>
                  <div className={`font-bold text-sm ${log.type === 'food' ? 'text-foreground' : 'text-green-600'}`}>
                    {log.type === 'food' ? `+${log.calories}` : `-${log.caloriesBurned}`} kcal
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
