import { Plus, Trash2, Coffee, Sun, Moon, Cookie } from 'lucide-react';
import type { FoodEntry, MealType } from '../../types';
import { MEAL_LABELS } from '../../types';
import { calcMealCalories } from '../../utils/helpers';

const MEAL_ICONS: Record<MealType, typeof Coffee> = {
  breakfast: Coffee,
  lunch: Sun,
  dinner: Moon,
  snacks: Cookie,
};

interface MealSectionProps {
  meal: MealType;
  entries: FoodEntry[];
  onAdd: () => void;
  onRemove: (id: string) => void;
}

export default function MealSection({
  meal,
  entries,
  onAdd,
  onRemove,
}: MealSectionProps) {
  const Icon = MEAL_ICONS[meal];
  const totalCal = calcMealCalories(entries);

  return (
    <div className="bg-white rounded-2xl shadow-sm">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Icon className="w-5 h-5 text-gray-400" />
          <h3 className="font-semibold text-gray-800">{MEAL_LABELS[meal]}</h3>
          <span className="text-sm text-gray-400">{totalCal} ккал</span>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-1 text-sm text-green-600 hover:text-green-700 font-medium cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Добавить
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="px-5 py-6 text-center text-sm text-gray-300">
          Нет записей
        </div>
      ) : (
        <ul className="divide-y divide-gray-50">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">
                  {entry.productName}
                </p>
                <p className="text-xs text-gray-400">
                  {entry.grams} г &middot; Б {entry.protein} &middot; Ж{' '}
                  {entry.fat} &middot; У {entry.carbs}
                </p>
              </div>
              <span className="text-sm font-semibold text-gray-700 mr-4">
                {Math.round(entry.calories)} ккал
              </span>
              <button
                onClick={() => onRemove(entry.id)}
                className="text-gray-300 hover:text-red-500 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
