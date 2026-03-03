import { useState } from 'react';
import { Save, Trash2 } from 'lucide-react';

interface SettingsPageProps {
  calorieGoal: number;
  onGoalChange: (goal: number) => void;
  onClearData: () => void;
}

export default function SettingsPage({
  calorieGoal,
  onGoalChange,
  onClearData,
}: SettingsPageProps) {
  const [localGoal, setLocalGoal] = useState(calorieGoal);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    onGoalChange(localGoal);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleClear() {
    if (window.confirm('Вы уверены? Все данные будут удалены без возможности восстановления.')) {
      onClearData();
    }
  }

  return (
    <div className="space-y-6 max-w-lg">
      <h2 className="text-xl font-bold text-gray-800">Настройки</h2>

      <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Цель калорий в день (ккал)
          </label>
          <input
            type="number"
            min={500}
            max={10000}
            value={localGoal}
            onChange={(e) => setLocalGoal(Number(e.target.value) || 0)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
          />
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-green-500 hover:bg-green-600 transition-colors cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {saved ? 'Сохранено!' : 'Сохранить'}
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-2">
          Опасная зона
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Удаление всех данных приложения из localStorage. Это действие необратимо.
        </p>
        <button
          onClick={handleClear}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          Очистить все данные
        </button>
      </div>
    </div>
  );
}
