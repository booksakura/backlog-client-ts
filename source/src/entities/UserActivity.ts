import type { Activity } from "./Activity";

export type UserActivity = Omit<Activity, "notifications"> & {
	notifications?: Array<never>;
};
