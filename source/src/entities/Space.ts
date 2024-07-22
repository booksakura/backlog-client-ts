import type { Language } from "../types/Language";
import type { TextFormattingRule } from "../types/TextFormattingRule";

export interface Space {
	readonly spaceKey: string;
	readonly name: string;
	readonly ownerId: number;
	readonly lang: Language;
	readonly timezone: string;
	readonly reportSendTime: string;
	readonly textFormattingRule: TextFormattingRule;
	readonly created: string;
	readonly updated: string;
}
