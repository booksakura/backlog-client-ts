import type { Order } from "./Order";
import type { PaginateCount } from "./PaginateCount";
export interface GetListOfSharedFilesParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** Directory path ディレクトリのパス */
    path: string;
    /** ”asc” or “desc” default=“desc” ”asc”または”desc” 指定が無い場合は”desc” */
    order?: Order;
    /** offset */
    offset?: number;
    /** number of records to retrieve(1-100) default=20 取得上限(1-100) 指定が無い場合は20 */
    count?: PaginateCount;
}
