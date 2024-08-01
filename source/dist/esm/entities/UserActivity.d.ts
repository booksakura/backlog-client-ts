import type { Activity } from "./Activity";
export type UserActivity = Omit<Activity, "notifications"> & {
    readonly notifications?: Array<never>;
};
