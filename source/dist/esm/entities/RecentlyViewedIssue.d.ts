import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { Issue } from "./Issue";
export interface RecentlyViewedIssue {
    readonly issue: Issue;
    readonly updated: DateTimeTzString;
}
