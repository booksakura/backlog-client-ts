import type { Activity } from "./Activity";
export type ProjectActivity = Omit<Activity, "notifications"> & {
    readonly notifications?: Array<never>;
};
