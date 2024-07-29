import type { ActivityTypeId } from "../types/ActivityTypeId";
import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { URlString } from "../types/URlString";
import type { User } from "./User";

export interface Webhook {
	id: number;
	name: string;
	description: string;
	hookUrl: URlString;
	allEvent: boolean;
	activityTypeIds: ActivityTypeId[];
	created: DateTimeTzString;
	createdUser: User;
	updated: DateTimeTzString;
	updatedUser: User;
}
