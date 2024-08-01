import type { DateTimeTzString } from "../../types/DateTimeTzString";
import type { Issue } from "../Issue";
export interface WatchingItemIssue {
    readonly id: number;
    readonly resourceAlreadyRead: boolean;
    readonly note: string | null;
    readonly type: "issue";
    readonly issue: Issue;
    readonly lastContentUpdated: DateTimeTzString;
    readonly created: DateTimeTzString;
    readonly updated: DateTimeTzString;
}
