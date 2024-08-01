export interface DeleteIssueAttachmentParams {
    /** Issue ID or Issue Key 課題のID または 課題キー */
    issueIdOrKey: string | number;
    /** Attachment file ID 添付ファイルのID */
    attachmentId: number;
}
