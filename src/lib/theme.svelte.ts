import { browser } from '$app/env';
const THEME_KEY = 'THEME';

export const themeOptions = [
	'light',
	'dark',
	'cupcake',
	'bumblebee',
	'emerald',
	'corporate',
	'synthwave',
	'retro',
	'cyberpunk',
	'valentine',
	'halloween',
	'garden',
	'forest',
	'aqua',
	'lofi',
	'pastel',
	'fantasy',
	'wireframe',
	'black',
	'luxury',
	'dracula',
	'cmyk',
	'autumn',
	'business',
	'acid',
	'lemonade',
	'night',
	'coffee',
	'winter',
	'dim',
	'nord',
	'sunset',
	'caramellatte',
	'abyss',
	'silk'
] as const;

class ThemeController {
	currentTheme: (typeof themeOptions)[number];

	constructor() {
		this.currentTheme = $state('light');
	}

	init() {
		if (!browser) {
			throw new Error('Init in component initialization');
		}

		$effect(() => {
			localStorage.setItem(THEME_KEY, this.currentTheme);
		});

		this.currentTheme =
			(localStorage.getItem(THEME_KEY) as (typeof themeOptions)[number]) ??
			(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
	}
}

export default new ThemeController();
