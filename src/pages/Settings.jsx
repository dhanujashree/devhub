import { useContext } from 'react';
import { ThemeContext } from '../App';

export default function Settings(){
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="bg-card p-6 rounded border border-border text-white max-w-xl">
        <h2 className="text-lg font-semibold mb-3">Theme</h2>
        <div className="space-y-2">
          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="theme"
              value="light"
              checked={theme === 'light'}
              onChange={() => setTheme('light')}
              className="rounded"
            />
            <span className="text-sm">Light theme</span>
          </label>
          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={theme === 'dark'}
              onChange={() => setTheme('dark')}
              className="rounded"
            />
            <span className="text-sm">Dark theme</span>
          </label>
        </div>
      </div>
    </div>
  )
}
