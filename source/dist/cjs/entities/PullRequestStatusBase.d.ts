import type { PullRequestStatusType } from "../types/PullRequestStatusType";
export interface PullRequestStatusBase {
    id: PullRequestStatusType;
    name: string;
}
export interface PullRequestStatusOpen extends PullRequestStatusBase {
    id: 1;
    name: "Open";
}
export interface PullRequestStatusClosed extends PullRequestStatusBase {
    id: 2;
    name: "Closed";
}
export interface PullRequestStatusMerged extends PullRequestStatusBase {
    id: 3;
    name: "Merged";
}
