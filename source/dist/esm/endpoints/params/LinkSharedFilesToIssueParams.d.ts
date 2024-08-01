export interface LinkSharedFilesToIssueParams {
    /** Issue ID or Issue Key 課題のID または 課題キー */
    issueIdOrKey: string | number;
    /** Shared File ID 共有ファイルのID */
    fileId: number[];
}
