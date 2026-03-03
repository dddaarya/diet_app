import { BookOpen, BarChart3, Settings, Flame } from 'lucide-react';

export type Page = 'diary' | 'stats' | 'settings';

interface SidebarProps {
  current: Page;
  onNavigate: (page: Page) => void;
}

const NAV_ITEMS: { page: Page; label: string; icon: typeof BookOpen }[] = [
  { page: 'diary', label: 'Дневник', icon: BookOpen },
  { page: 'stats', label: 'Статистика', icon: BarChart3 },
  { page: 'settings', label: 'Настройки', icon: Settings },
];

export default function Sidebar({ current, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-gray-900 text-gray-300 flex flex-col">
      <div className="flex items-center gap-2 px-5 py-6">
        <Flame className="w-7 h-7 text-orange-400" />
        <span className="text-xl font-bold text-white tracking-tight">
          CalorieTracker
        </span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {NAV_ITEMS.map(({ page, label, icon: Icon }) => {
          const active = page === current;
          return (
            <button
              key={page}
              onClick={() => onNavigate(page)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-gray-800 text-white'
                  : 'hover:bg-gray-800/60 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="px-5 py-4 text-xs text-gray-600">
        &copy; 2026 CalorieTracker
      </div>
    </aside>
  );
}
