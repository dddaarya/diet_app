import { useState } from 'react';
import Sidebar from './components/Sidebar';
import type { Page } from './components/Sidebar';
import DiaryPage from './components/Diary/DiaryPage';
import StatsPage from './components/Stats/StatsPage';
import SettingsPage from './components/Settings/SettingsPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { AppData } from './types';

const DEFAULT_DATA: AppData = {
  days: {},
  calorieGoal: 2000,
};

export default function App() {
  const [page, setPage] = useState<Page>('diary');
  const [data, setData, clearData] = useLocalStorage<AppData>(
    'calorieTrackerData',
    DEFAULT_DATA,
  );

  function handleGoalChange(goal: number) {
    setData({ ...data, calorieGoal: goal });
  }

  function handleClearData() {
    clearData();
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar current={page} onNavigate={setPage} />

      <main className="flex-1 ml-60 p-8">
        <div className="max-w-3xl mx-auto">
          {page === 'diary' && (
            <DiaryPage data={data} onChange={setData} />
          )}
          {page === 'stats' && <StatsPage data={data} />}
          {page === 'settings' && (
            <SettingsPage
              calorieGoal={data.calorieGoal}
              onGoalChange={handleGoalChange}
              onClearData={handleClearData}
            />
          )}
        </div>
      </main>
    </div>
  );
}
