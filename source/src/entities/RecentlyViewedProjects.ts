import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { Project } from "./Project";

export interface RecentlyViewedProjects {
	readonly project: Project;
	readonly updated: DateTimeTzString;
}
