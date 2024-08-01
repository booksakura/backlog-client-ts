export interface DownloadPullRequestAttachmentParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** Repository ID or Repository name リポジトリのID または リポジトリ名 */
    repoIdOrName: string | number;
    /** Pull request number プルリクエストの番号 */
    number: number;
    /** Attached file’s ID 添付ファイルのID */
    attachmentId: number;
}
