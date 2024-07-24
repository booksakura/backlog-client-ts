import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { User } from "./User";

export interface Star {
	readonly id: number;
	readonly comment?: string;
	readonly url: string;
	readonly title: string;
	readonly presenter: User;
	readonly created: DateTimeTzString;
}
