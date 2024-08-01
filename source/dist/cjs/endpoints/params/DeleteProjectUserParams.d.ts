export interface DeleteProjectUserParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** User ID 追加するユーザーのID */
    userId: number;
}
