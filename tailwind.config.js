/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx}',
		'./components/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Helvetica', 'Arial', 'sans-serif'],
			},
			// The values live in styles/globals.css as CSS variables.
			colors: {
				ground: 'var(--ground)',
				surface: 'var(--surface)',
				'surface-2': 'var(--surface-2)',
				ink: 'var(--ink)',
				muted: 'var(--muted)',
				accent: 'var(--accent)',
			},
		},
	},
	plugins: [],
}
