export interface Product {
  id: string;
  name: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  fatPer100g: number;
  carbsPer100g: number;
}

export interface FoodEntry {
  id: string;
  productName: string;
  grams: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export interface DayLog {
  date: string;
  meals: Record<MealType, FoodEntry[]>;
}

export interface AppData {
  days: Record<string, DayLog>;
  calorieGoal: number;
}

export const MEAL_LABELS: Record<MealType, string> = {
  breakfast: 'Завтрак',
  lunch: 'Обед',
  dinner: 'Ужин',
  snacks: 'Перекусы',
};
