export interface GetProjectUserListParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** Set to true to exclude members that part of project groups and false to get all members. Default is false. グループを介してプロジェクトに参加しているメンバーを除く */
    excludeGroupMembers?: boolean;
}
