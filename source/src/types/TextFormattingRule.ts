export const TEXT_FORMATTING_RULE = {
	Backlog: "backlog",
	Markdown: "markdown",
	Undef: null,
} as const;

export type TextFormattingRule = (typeof TEXT_FORMATTING_RULE)[keyof typeof TEXT_FORMATTING_RULE];
