export interface SpaceDiskUsageDetail {
    readonly projectId: number;
    readonly issue: number;
    readonly wiki: number;
    readonly file: number;
    readonly subversion: number;
    readonly git: number;
    readonly gitLFS: number;
    readonly pullRequest: number;
}
