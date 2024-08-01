import type { Order } from "./Order";
import type { PaginateCount } from "./PaginateCount";
export interface GetPullRequestCommentParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** Repository ID or Repository name リポジトリのID または リポジトリ名 */
    repoIdOrName: string | number;
    /** Pull request number プルリクエストの番号 */
    number: number;
    /** minimum ID 最小ID */
    minId?: number;
    /** maximum ID 最大ID */
    maxId?: number;
    /** number of records to retrieve(1-100) default=20 取得上限(1-100) 指定が無い場合は20 */
    count?: PaginateCount;
    /** ”asc” or “desc” default=“desc” ”asc”または”desc” 指定が無い場合は”desc” */
    order?: Order;
}
