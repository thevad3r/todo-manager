import { useTheme } from './ThemeContext';

const ThemeSwitcher = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            style={{
                padding: '8px',
                borderRadius: '4px',
                border: '1px solid #ddd',
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)'
            }}
        >
            {theme === 'light' ? '🌙 ' : '☀️ '}
            Переключить тему
        </button>

    );
};

export default ThemeSwitcher;