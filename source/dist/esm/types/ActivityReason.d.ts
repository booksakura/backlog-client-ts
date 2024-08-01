export declare const ACTIVITY_REASON: {
    readonly AssignedToIssue: 1;
    readonly IssueCommented: 2;
    readonly IssueCreated: 3;
    readonly IssueUpdated: 4;
    readonly FileAdded: 5;
    readonly ProjectUserAdded: 6;
    readonly Other: 9;
};
export type ActivityReason = (typeof ACTIVITY_REASON)[keyof typeof ACTIVITY_REASON];
