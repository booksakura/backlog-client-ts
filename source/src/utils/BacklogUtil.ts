export function joinUrlPath(...pathnames: string[]): string {
	// normalize slash
	const path = pathnames
		.map((v) => v.replace(/(^\/)|(\/$)/, ""))
		.filter((v) => 0 < v.length)
		.join("/");
	return `/${path}`;
}
