import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { User } from "./User";
export interface Team {
    readonly id: number;
    readonly name: string;
    readonly members: User[];
    readonly displayOrder: number;
    readonly createdUser?: User;
    readonly created: DateTimeTzString;
    readonly updatedUser?: User;
    readonly updated: DateTimeTzString;
}
