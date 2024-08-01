import type { SpaceDiskUsageDetail } from "./SpaceDiskUsageDetail";
export interface SpaceDiskUsage {
    readonly capacity: number;
    readonly issue: number;
    readonly wiki: number;
    readonly file: number;
    readonly subversion: number;
    readonly git: number;
    readonly gitLFS: number;
    readonly pullRequest: number;
    readonly details: SpaceDiskUsageDetail[];
}
