import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { AppData } from '../../types';
import { addDays, formatDate, getEmptyDay, calcDayTotals } from '../../utils/helpers';

interface StatsPageProps {
  data: AppData;
}

export default function StatsPage({ data }: StatsPageProps) {
  const today = formatDate(new Date());

  const last7: { date: string; label: string; calories: number; protein: number; fat: number; carbs: number }[] = [];

  for (let i = 6; i >= 0; i--) {
    const dateStr = addDays(today, -i);
    const day = data.days[dateStr] ?? getEmptyDay(dateStr);
    const totals = calcDayTotals(day);
    const d = new Date(dateStr + 'T00:00:00');
    last7.push({
      date: dateStr,
      label: d.toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'short' }),
      ...totals,
    });
  }

  const avgCalories = Math.round(last7.reduce((s, d) => s + d.calories, 0) / 7);
  const avgProtein = Math.round(last7.reduce((s, d) => s + d.protein, 0) / 7 * 10) / 10;
  const avgFat = Math.round(last7.reduce((s, d) => s + d.fat, 0) / 7 * 10) / 10;
  const avgCarbs = Math.round(last7.reduce((s, d) => s + d.carbs, 0) / 7 * 10) / 10;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">Статистика за 7 дней</h2>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-4">
          Калории по дням
        </h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                formatter={(value: number) => [`${value} ккал`, 'Калории']}
              />
              <Bar dataKey="calories" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-4">
          Средние показатели за неделю
        </h3>
        <div className="grid grid-cols-4 gap-4 text-center">
          <AvgCard label="Калории" value={`${avgCalories}`} unit="ккал" color="bg-orange-50 text-orange-600" />
          <AvgCard label="Белки" value={`${avgProtein}`} unit="г" color="bg-blue-50 text-blue-600" />
          <AvgCard label="Жиры" value={`${avgFat}`} unit="г" color="bg-yellow-50 text-yellow-600" />
          <AvgCard label="Углеводы" value={`${avgCarbs}`} unit="г" color="bg-red-50 text-red-600" />
        </div>
      </div>
    </div>
  );
}

function AvgCard({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: string;
  unit: string;
  color: string;
}) {
  return (
    <div className={`rounded-xl p-4 ${color}`}>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs mt-1 opacity-70">
        {unit} &middot; {label}
      </p>
    </div>
  );
}
