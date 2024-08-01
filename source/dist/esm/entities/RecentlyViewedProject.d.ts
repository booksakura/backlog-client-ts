import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { Project } from "./Project";
export interface RecentlyViewedProject {
    readonly project: Project;
    readonly updated: DateTimeTzString;
}
