export interface GetListOfIssueCommentNotificationsParams {
    /** Issue ID or Issue Key 課題のID または 課題キー */
    issueIdOrKey: string | number;
    /** Comment ID コメントのID */
    commentId: number;
}
