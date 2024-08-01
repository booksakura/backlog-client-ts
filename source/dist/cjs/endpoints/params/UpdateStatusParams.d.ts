import type { ProjectStatusColor } from "../../types/ProjectStatusColor";
export interface UpdateStatusParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** Status ID 状態のID */
    id: number;
    /** Status name 状態の名前 */
    name?: string;
    /** Background color 状態の背景色 */
    color?: ProjectStatusColor;
}
