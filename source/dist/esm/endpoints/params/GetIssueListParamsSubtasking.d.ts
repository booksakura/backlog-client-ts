/** Subtasking 親子課題の条件 */
export declare const GET_ISSUE_LIST_PARAMS_SUBTASKING: {
    /** All すべて */
    readonly All: 0;
    /** Exclude Child Issue 子課題以外 */
    readonly ExcludeChildIssue: 1;
    /** Child Issue 子課題 */
    readonly ChildIssue: 2;
    /** Neither Parent Issue nor Child Issue 親課題でも子課題でもない課題 */
    readonly NeitherParentIssueNorChildIssue: 3;
    /** Parent Issue 親課題 */
    readonly ParentIssue: 4;
};
/** Subtasking 親子課題の条件 */
export type GetIssueListParamsSubtasking = (typeof GET_ISSUE_LIST_PARAMS_SUBTASKING)[keyof typeof GET_ISSUE_LIST_PARAMS_SUBTASKING];
