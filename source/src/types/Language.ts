export const LANGUAGE = {
	En: "en",
	Ja: "ja",
	Undef: null,
} as const;

export type Language = (typeof LANGUAGE)[keyof typeof LANGUAGE];
