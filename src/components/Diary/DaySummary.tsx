import { Flame, Drumstick, Droplets, Wheat } from 'lucide-react';

interface DaySummaryProps {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  calorieGoal: number;
}

export default function DaySummary({
  calories,
  protein,
  fat,
  carbs,
  calorieGoal,
}: DaySummaryProps) {
  const pct = Math.min((calories / calorieGoal) * 100, 100);
  const over = calories > calorieGoal;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="grid grid-cols-4 gap-4 mb-5">
        <Stat
          icon={<Flame className="w-5 h-5 text-orange-500" />}
          label="Калории"
          value={`${calories}`}
          unit="ккал"
          color="text-orange-600"
        />
        <Stat
          icon={<Drumstick className="w-5 h-5 text-blue-500" />}
          label="Белки"
          value={`${protein}`}
          unit="г"
          color="text-blue-600"
        />
        <Stat
          icon={<Droplets className="w-5 h-5 text-yellow-500" />}
          label="Жиры"
          value={`${fat}`}
          unit="г"
          color="text-yellow-600"
        />
        <Stat
          icon={<Wheat className="w-5 h-5 text-red-500" />}
          label="Углеводы"
          value={`${carbs}`}
          unit="г"
          color="text-red-600"
        />
      </div>

      <div>
        <div className="flex justify-between text-sm mb-1.5">
          <span className="text-gray-500">
            {calories} / {calorieGoal} ккал
          </span>
          <span className={over ? 'text-red-500 font-semibold' : 'text-gray-500'}>
            {Math.round(pct)}%
          </span>
        </div>
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              over ? 'bg-red-500' : 'bg-green-500'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  unit,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  color: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      {icon}
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
      <span className="text-xs text-gray-400">
        {unit} &middot; {label}
      </span>
    </div>
  );
}
