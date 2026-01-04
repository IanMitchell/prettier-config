/** @type {import("prettier").Config} */
export const config = {
	quoteProps: "consistent",
	useTabs: true,
	plugins: [
		"prettier-plugin-packagejson",
		"prettier-plugin-organize-imports",
	],
};

/** @type {import("prettier").Config} */
export const tailwindConfig = {
	...config,
	plugins: [
		"prettier-plugin-tailwindcss",
		...config.plugins,

	],
	tailwindStylesheet: "./app/styles.css"
}
