import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { User } from "./User";
export interface WikiHistory {
    readonly pageId: number;
    readonly version: number;
    readonly name: string;
    readonly content: string;
    readonly createdUser: User;
    readonly created: DateTimeTzString;
}
