export interface DeleteIssueTypeParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** Issue Type ID 種別のID */
    id: number;
    /** type ID to change linked issue 紐づく課題を付け替える先の種別のID */
    substituteIssueTypeId: number;
}
