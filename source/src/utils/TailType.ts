// biome-ignore lint/suspicious/noExplicitAny: <explanation>
export type TailType<T extends any[]> = ((...args: T) => any) extends (
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	head: any,
	...tail: infer R
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
) => any
	? R
	: never;
