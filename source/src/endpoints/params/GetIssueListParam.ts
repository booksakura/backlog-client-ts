export type GetIssueListParamOrder = "asc" | "desc";

export type GetIssueListParamSort =
	| "issueType"
	| "category"
	| "version"
	| "milestone"
	| "summary"
	| "status"
	| "priority"
	| "attachment"
	| "sharedFile"
	| "created"
	| "createdUser"
	| "updated"
	| "updatedUser"
	| "assignee"
	| "startDate"
	| "dueDate"
	| "estimatedHours"
	| "actualHours"
	| "childIssue"
	| `customField_${number}`;

export const GET_ISSUE_LIST_PARAM_SUBTASKING = {
	/** All すべて */
	All: 0,
	/** Exclude Child Issue 子課題以外 */
	ExcludeChildIssue: 1,
	/** Child Issue 子課題 */
	ChildIssue: 2,
	/** Neither Parent Issue nor Child Issue 親課題でも子課題でもない課題 */
	NeitherParentIssueNorChildIssue: 3,
	/** Parent Issue 親課題 */
	ParentIssue: 4,
} as const;

export type GetIssueListParamSubtasking =
	(typeof GET_ISSUE_LIST_PARAM_SUBTASKING)[keyof typeof GET_ISSUE_LIST_PARAM_SUBTASKING];

export interface GetIssueListParam {
	/** Project ID プロジェクトのID */
	projectId?: number[];
	/** Issue Type ID 種別のID */
	issueTypeId?: number[];
	/** Category ID カテゴリーのID */
	categoryId?: number[];
	/** Version ID 発生バージョンのID */
	versionId?: number[];
	/** Milestone ID マイルストーンのID */
	milestoneId?: number[];
	/** Status ID 状態のID */
	statusId?: number[];
	/** Priority ID 優先度のID */
	priorityId?: number[];
	/** Assignee ID 担当者のID */
	assigneeId?: number[];
	/** Created User ID 登録者のID */
	createdUserId?: number[];
	/** Resolution ID 完了理由のID */
	resolutionId?: number[];
	/** Subtasking 親子課題の条件 */
	parentChild?: GetIssueListParamSubtasking;
	/** True to make include Issue with Attachment 添付ファイルを含む場合はtrue */
	attachment?: boolean;
	/** True to make include Issue with File 共有ファイルを含む場合はtrue */
	sharedFile?: boolean;
	/** What to sort results by 課題一覧のソートに使用する属性名 */
	sort?: GetIssueListParamSort;
	/** Order of the sort “asc” or “desc” default=“desc” ”asc”または”desc” 指定が無い場合は”desc”*/
	order?: GetIssueListParamOrder;
	/** offset */
	offset?: number;
	/** number of records to retrieve(1-100) default=20 取得上限(1-100) 指定が無い場合は20 */
	count?: number;
	/** Created since (yyyy-MM-dd) 登録日 (yyyy-MM-dd) */
	createdSince?: string;
	/** Created until (yyyy-MM-dd) 登録日 (yyyy-MM-dd) */
	createdUntil?: string;
	/** Updated since (yyyy-MM-dd) 更新日 (yyyy-MM-dd) */
	updatedSince?: string;
	/** Updated until (yyyy-MM-dd) 更新日 (yyyy-MM-dd) */
	updatedUntil?: string;
	/** Start Date since (yyyy-MM-dd) 開始日 (yyyy-MM-dd) */
	startDateSince?: string;
	/** Start Date until (yyyy-MM-dd) 開始日 (yyyy-MM-dd) */
	startDateUntil?: string;
	/** Due Date since (yyyy-MM-dd) 期限日 (yyyy-MM-dd) */
	dueDateSince?: string;
	/** Due Date until (yyyy-MM-dd) 期限日 (yyyy-MM-dd) */
	dueDateUntil?: string;
	/** Issue ID 課題のID */
	id?: number[];
	/** Parent Issue ID 親課題のID */
	parentIssueId?: number[];
	/** Keyword 検索キーワード */
	keyword?: string;
}
