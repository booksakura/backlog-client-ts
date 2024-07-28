import type { Activity } from "./Activity";

export type ProjectActivity = Omit<Activity, "notifications"> & {
	notifications?: Array<never>;
};
