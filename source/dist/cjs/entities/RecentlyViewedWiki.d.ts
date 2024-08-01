import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { Wiki } from "./Wiki";
export interface RecentlyViewedWiki {
    readonly page: Wiki;
    readonly updated: DateTimeTzString;
}
