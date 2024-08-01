import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { User } from "./User";
export interface SharedFile {
    readonly id: number;
    readonly projectId: number;
    readonly type: string;
    readonly dir: string;
    readonly name: string;
    readonly size: number;
    readonly createdUser: User;
    readonly created: DateTimeTzString;
    readonly updatedUser?: User;
    readonly updated?: DateTimeTzString;
}
