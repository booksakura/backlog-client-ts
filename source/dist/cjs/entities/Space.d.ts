import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { Language } from "../types/Language";
import type { TextFormattingRule } from "../types/TextFormattingRule";
import type { TimeString } from "../types/TimeString";
export interface Space {
    readonly spaceKey: string;
    readonly name: string;
    readonly ownerId: number;
    readonly lang: Language;
    readonly timezone: string;
    readonly reportSendTime: TimeString;
    readonly textFormattingRule: TextFormattingRule;
    readonly created: DateTimeTzString;
    readonly updated: DateTimeTzString;
}
