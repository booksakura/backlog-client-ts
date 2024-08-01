import type { ProjectStatusColor } from "../../types/ProjectStatusColor";
export interface AddStatusParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** Status name 状態の名前 */
    name: string;
    /** Background color 状態の背景色 */
    color: ProjectStatusColor;
}
