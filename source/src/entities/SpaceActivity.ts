import type { Activity } from "./Activity";

export type SpaceActivity = Omit<Activity, "notifications"> & {
	notifications?: Array<never>;
};
