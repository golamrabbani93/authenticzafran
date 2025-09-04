'use client';
import {createContext, useContext, useState, useEffect, ReactNode} from 'react';

// Define the theme type
interface Theme {
	'--color-primary': string;
	'--color-secondary': string;
	'--color-body': string;
	'--color-heading-1': string;
	'--color-white': string;
	'--color-success': string;
	'--color-danger': string;
	'--color-warning': string;
	'--color-info': string;
	'--color-facebook': string;
	'--color-twitter': string;
	'--color-youtube': string;
	'--color-linkedin': string;
	'--color-pinterest': string;
	'--color-instagram': string;
	'--color-vimeo': string;
	'--color-twitch': string;
	'--color-discord': string;
}

// Define context type
interface ThemeContextType {
	theme: string;
	toggleTheme: () => void;
}

// Default light theme
const lightTheme: Theme = {
	'--color-primary': '#629D23',
	'--color-secondary': '#1F1F25',
	'--color-body': '#6E777D',
	'--color-heading-1': '#2C3C28',
	'--color-white': '#fff',
	'--color-success': '#3EB75E',
	'--color-danger': '#DC2626',
	'--color-warning': '#FF8F3C',
	'--color-info': '#1BA2DB',
	'--color-facebook': '#3B5997',
	'--color-twitter': '#1BA1F2',
	'--color-youtube': '#ED4141',
	'--color-linkedin': '#0077B5',
	'--color-pinterest': '#E60022',
	'--color-instagram': '#C231A1',
	'--color-vimeo': '#00ADEF',
	'--color-twitch': '#6441A3',
	'--color-discord': '#7289da',
};

// Dark theme example
const darkTheme: Theme = {
	'--color-primary': '#2AB3F4',
	'--color-secondary': '#33333A',
	'--color-body': '#A0A7AD',
	'--color-heading-1': '#4A5A46',
	'--color-white': '#f0f0f0',
	'--color-success': '#54C774',
	'--color-danger': '#EF4444',
	'--color-warning': '#FFA559',
	'--color-info': '#38BDF8',
	'--color-facebook': '#4A6BB0',
	'--color-twitter': '#2AB3F4',
	'--color-youtube': '#FF5555',
	'--color-linkedin': '#1A91D0',
	'--color-pinterest': '#F5193B',
	'--color-instagram': '#D94AB7',
	'--color-vimeo': '#19C1FF',
	'--color-twitch': '#7B54B9',
	'--color-discord': '#879AE8',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{children: ReactNode}> = ({children}) => {
	const [theme, setTheme] = useState<string>('dark');

	useEffect(() => {
		const root = document.documentElement;
		console.log('🚀🚀 ~ ThemeProvider ~ root:', root);
		const selectedTheme: Theme = theme === 'light' ? lightTheme : darkTheme;

		Object.entries(selectedTheme).forEach(([key, value]) => {
			root.style.setProperty(key, value);
		});
	}, [theme]);

	const toggleTheme = () => {
		setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
	};

	return <ThemeContext.Provider value={{theme, toggleTheme}}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useTheme must be used within a ThemeProvider');
	}
	return context;
};
