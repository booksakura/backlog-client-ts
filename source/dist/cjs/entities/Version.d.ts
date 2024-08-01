import type { DateTimeTzString } from "../types/DateTimeTzString";
export interface Version {
    readonly id: number;
    readonly projectId: number;
    readonly name: string;
    readonly description?: string;
    readonly startDate?: DateTimeTzString;
    readonly releaseDueDate?: DateTimeTzString;
    readonly archived: boolean;
    readonly displayOrder: number;
}
