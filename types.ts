
export interface UserProfile {
  goal: 'lose-weight' | 'build-muscle' | 'improve-endurance' | 'maintain-fitness';
  activityLevel: 'sedentary' | 'lightly-active' | 'moderately-active' | 'very-active';
  dietaryRestrictions: string;
  preferences: string;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  notes?: string;
}

export interface WorkoutSession {
  name: string;
  duration: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  title: string;
  sessions: WorkoutSession[];
}

export interface Meal {
  name: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  dish: string;
  calories: number;
  recipe: string[];
}

export interface MealPlan {
  dailyCalories: number;
  meals: Meal[];
}

export interface ShoppingListItem {
  categoryName: string;
  items: string[];
}

export interface ShoppingList {
  categories: ShoppingListItem[];
}

export interface GeneratedPlan {
  workoutPlan: WorkoutPlan;
  mealPlan: MealPlan;
  shoppingList: ShoppingList;
}
