import { useState, useMemo } from 'react';
import { X } from 'lucide-react';
import { defaultProducts } from '../../data/products';
import type { Product, MealType } from '../../types';
import { MEAL_LABELS } from '../../types';
import { generateId } from '../../utils/helpers';
import type { FoodEntry } from '../../types';

interface AddFoodModalProps {
  meal: MealType;
  onSave: (entry: FoodEntry) => void;
  onClose: () => void;
}

const QUICK_GRAMS = [50, 100, 150, 200];

export default function AddFoodModal({ meal, onSave, onClose }: AddFoodModalProps) {
  const [query, setQuery] = useState('');
  const [grams, setGrams] = useState(100);
  const [caloriesPer100, setCaloriesPer100] = useState(0);
  const [proteinPer100, setProteinPer100] = useState(0);
  const [fatPer100, setFatPer100] = useState(0);
  const [carbsPer100, setCarbsPer100] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    return defaultProducts.filter((p) =>
      p.name.toLowerCase().includes(lower),
    );
  }, [query]);

  function selectProduct(p: Product) {
    setQuery(p.name);
    setCaloriesPer100(p.caloriesPer100g);
    setProteinPer100(p.proteinPer100g);
    setFatPer100(p.fatPer100g);
    setCarbsPer100(p.carbsPer100g);
    setShowSuggestions(false);
  }

  const ratio = grams / 100;
  const calcCalories = Math.round(caloriesPer100 * ratio);
  const calcProtein = Math.round(proteinPer100 * ratio * 10) / 10;
  const calcFat = Math.round(fatPer100 * ratio * 10) / 10;
  const calcCarbs = Math.round(carbsPer100 * ratio * 10) / 10;

  function handleSave() {
    if (!query.trim()) return;
    onSave({
      id: generateId(),
      productName: query.trim(),
      grams,
      calories: calcCalories,
      protein: calcProtein,
      fat: calcFat,
      carbs: calcCarbs,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">
            Добавить в {MEAL_LABELS[meal].toLowerCase()}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Product name with autocomplete */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Название продукта
            </label>
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Начните вводить..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
            />
            {showSuggestions && suggestions.length > 0 && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {suggestions.map((p) => (
                  <li
                    key={p.id}
                    onMouseDown={() => selectProduct(p)}
                    className="px-3 py-2 text-sm hover:bg-green-50 cursor-pointer"
                  >
                    <span className="font-medium">{p.name}</span>
                    <span className="text-gray-400 ml-2">
                      {p.caloriesPer100g} ккал/100 г
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Grams */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Граммы
            </label>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min={1}
                value={grams}
                onChange={(e) => setGrams(Number(e.target.value) || 0)}
                className="w-24 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
              />
              {QUICK_GRAMS.map((g) => (
                <button
                  key={g}
                  onClick={() => setGrams(g)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    grams === g
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Nutrients per 100g */}
          <div className="grid grid-cols-2 gap-3">
            <NumField label="Калории / 100 г" value={caloriesPer100} onChange={setCaloriesPer100} />
            <NumField label="Белки / 100 г" value={proteinPer100} onChange={setProteinPer100} />
            <NumField label="Жиры / 100 г" value={fatPer100} onChange={setFatPer100} />
            <NumField label="Углеводы / 100 г" value={carbsPer100} onChange={setCarbsPer100} />
          </div>

          {/* Calculated totals */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-2">
              Итого за {grams} г:
            </p>
            <div className="grid grid-cols-4 gap-2 text-center">
              <MiniStat label="Ккал" value={calcCalories} color="text-orange-600" />
              <MiniStat label="Белки" value={calcProtein} color="text-blue-600" />
              <MiniStat label="Жиры" value={calcFat} color="text-yellow-600" />
              <MiniStat label="Углеводы" value={calcCarbs} color="text-red-600" />
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
          >
            Отмена
          </button>
          <button
            onClick={handleSave}
            disabled={!query.trim()}
            className="flex-1 py-2.5 rounded-lg text-sm font-medium text-white bg-green-500 hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
}

function NumField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      <input
        type="number"
        min={0}
        step="any"
        value={value || ''}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
      />
    </div>
  );
}

function MiniStat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <p className={`text-lg font-bold ${color}`}>{value}</p>
      <p className="text-xs text-gray-400">{label}</p>
    </div>
  );
}
