import type { DateTimeTzString } from "../../types/DateTimeTzString";
export interface ActivityMilestone {
    readonly id: number;
    readonly name: string;
    readonly start_date?: DateTimeTzString;
    readonly reference_date?: DateTimeTzString;
    readonly description: string;
}
