import { useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import type { AppData, MealType, FoodEntry } from '../../types';
import {
  formatDate,
  formatDisplayDate,
  addDays,
  getEmptyDay,
  calcDayTotals,
} from '../../utils/helpers';
import DaySummary from './DaySummary';
import MealSection from './MealSection';
import AddFoodModal from './AddFoodModal';

interface DiaryPageProps {
  data: AppData;
  onChange: (data: AppData) => void;
}

const MEALS: MealType[] = ['breakfast', 'lunch', 'dinner', 'snacks'];

export default function DiaryPage({ data, onChange }: DiaryPageProps) {
  const [currentDate, setCurrentDate] = useState(formatDate(new Date()));
  const [modalMeal, setModalMeal] = useState<MealType | null>(null);

  const day = data.days[currentDate] ?? getEmptyDay(currentDate);
  const totals = calcDayTotals(day);

  function updateDay(updated: typeof day) {
    onChange({
      ...data,
      days: { ...data.days, [currentDate]: updated },
    });
  }

  function handleAddEntry(entry: FoodEntry) {
    if (!modalMeal) return;
    const updated = {
      ...day,
      meals: {
        ...day.meals,
        [modalMeal]: [...day.meals[modalMeal], entry],
      },
    };
    updateDay(updated);
    setModalMeal(null);
  }

  function handleRemoveEntry(meal: MealType, entryId: string) {
    const updated = {
      ...day,
      meals: {
        ...day.meals,
        [meal]: day.meals[meal].filter((e) => e.id !== entryId),
      },
    };
    updateDay(updated);
  }

  return (
    <div className="space-y-6">
      {/* Date navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentDate(addDays(currentDate, -1))}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 text-gray-500" />
        </button>
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-800 capitalize">
            {formatDisplayDate(currentDate)}
          </h2>
        </div>
        <button
          onClick={() => setCurrentDate(addDays(currentDate, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <DaySummary {...totals} calorieGoal={data.calorieGoal} />

      {MEALS.map((meal) => (
        <MealSection
          key={meal}
          meal={meal}
          entries={day.meals[meal]}
          onAdd={() => setModalMeal(meal)}
          onRemove={(id) => handleRemoveEntry(meal, id)}
        />
      ))}

      {modalMeal && (
        <AddFoodModal
          meal={modalMeal}
          onSave={handleAddEntry}
          onClose={() => setModalMeal(null)}
        />
      )}
    </div>
  );
}
