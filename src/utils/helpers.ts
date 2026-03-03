import type { DayLog, FoodEntry, MealType } from '../types';

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatDisplayDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return formatDate(d);
}

export function getEmptyDay(date: string): DayLog {
  return {
    date,
    meals: { breakfast: [], lunch: [], dinner: [], snacks: [] },
  };
}

export function calcDayTotals(day: DayLog) {
  const all: FoodEntry[] = (Object.keys(day.meals) as MealType[]).flatMap(
    (m) => day.meals[m],
  );
  return {
    calories: Math.round(all.reduce((s, e) => s + e.calories, 0)),
    protein: Math.round(all.reduce((s, e) => s + e.protein, 0) * 10) / 10,
    fat: Math.round(all.reduce((s, e) => s + e.fat, 0) * 10) / 10,
    carbs: Math.round(all.reduce((s, e) => s + e.carbs, 0) * 10) / 10,
  };
}

export function calcMealCalories(entries: FoodEntry[]): number {
  return Math.round(entries.reduce((s, e) => s + e.calories, 0));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
