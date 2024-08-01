import type { Activity } from "./Activity";
export type SpaceActivity = Omit<Activity, "notifications"> & {
    readonly notifications?: Array<never>;
};
