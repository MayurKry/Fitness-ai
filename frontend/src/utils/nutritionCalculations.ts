
export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';
export type Goal = 'lose_weight' | 'maintain' | 'gain_muscle';
export type GoalPace = 'mild' | 'moderate' | 'aggressive';

interface UserStats {
    gender: Gender;
    age: number;
    height: number; // cm
    weight: number; // kg
    activityLevel: ActivityLevel;
    goal: Goal;
    pace?: GoalPace; // Optional, defaults to moderate if not provided for loss/gain
}

interface MacroResult {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}

export const calculateBMR = (stats: UserStats): number => {
    // Mifflin-St Jeor Equation
    const { weight, height, age, gender } = stats;
    let bmr = (10 * weight) + (6.25 * height) - (5 * age);

    if (gender === 'male') {
        bmr += 5;
    } else {
        bmr -= 161;
    }

    return Math.round(bmr);
};

export const calculateTDEE = (bmr: number, activityLevel: ActivityLevel): number => {
    const multipliers: Record<ActivityLevel, number> = {
        'sedentary': 1.2,
        'lightly_active': 1.375,
        'moderately_active': 1.55,
        'very_active': 1.75
    };

    return Math.round(bmr * multipliers[activityLevel]);
};

export const calculateTargetCalories = (tdee: number, stats: UserStats): number => {
    const { goal, pace = 'moderate' } = stats;

    if (goal === 'maintain') return tdee;

    let adjustment = 0;

    if (goal === 'lose_weight') {
        switch (pace) {
            case 'mild': adjustment = -250; break;
            case 'moderate': adjustment = -500; break;
            case 'aggressive': adjustment = -750; break;
        }
    } else if (goal === 'gain_muscle') {
        // Mapping pace to lean/bulk for simplicity
        switch (pace) {
            case 'mild': adjustment = 250; break; // Lean gain
            case 'moderate': adjustment = 500; break; // Standard bulk
            case 'aggressive': adjustment = 500; break; // Aggressive bulk (capped at 500 usually)
        }
    }

    return Math.max(1200, tdee + adjustment); // Safety floor of 1200 kcal
};

export const calculateMacros = (targetCalories: number, stats: UserStats): MacroResult => {
    const { weight, goal } = stats;

    // 1. Protein Anchoring
    let proteinPerKg = 1.6; // Default/Maintenance

    if (goal === 'lose_weight') {
        proteinPerKg = 2.0; // Higher protein to spare muscle in deficit
    } else if (goal === 'gain_muscle') {
        proteinPerKg = 2.0; // Optimal for muscle synthesis
    }

    const proteinGrams = Math.round(weight * proteinPerKg);
    const proteinCalories = proteinGrams * 4;

    // 2. Remaining Calories
    const remainingCalories = Math.max(0, targetCalories - proteinCalories);

    // 3. Split Remainder (Carbs vs Fat)
    let carbSplit = 0.5; // Default 50/50 split of remainder

    if (goal === 'lose_weight') {
        // Moderate carb, moderate fat
        carbSplit = 0.5;
    } else if (goal === 'gain_muscle') {
        // Higher carbs for energy
        carbSplit = 0.6;
    }

    const fatSplit = 1 - carbSplit;

    const carbCalories = remainingCalories * carbSplit;
    const fatCalories = remainingCalories * fatSplit;

    const carbGrams = Math.round(carbCalories / 4);
    const fatGrams = Math.round(fatCalories / 9);

    return {
        calories: Math.round(targetCalories),
        protein: proteinGrams,
        carbs: carbGrams,
        fat: fatGrams
    };
};

export const calculateNutritionPlan = (stats: UserStats): MacroResult => {
    const bmr = calculateBMR(stats);
    const tdee = calculateTDEE(bmr, stats.activityLevel);
    const targetCalories = calculateTargetCalories(tdee, stats);
    return calculateMacros(targetCalories, stats);
};
