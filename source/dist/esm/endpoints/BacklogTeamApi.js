import { requestApiDelete, requestApiGet, requestApiGetFile, requestApiPost, } from "../api/BacklogApiEndpoint";
import { BacklogError } from "../errors/BacklogError";
import { assert } from "../utils/BacklogUtil";
/**
 * Get List of Teams チーム一覧の取得
 *
 * Returns list of teams.
 */
export function getListOfTeams(config, params, context) {
    return requestApiGet({
        config,
        path: "teams",
        params,
        context,
    });
}
/**
 * Add Team チームの追加
 *
 * Adds new team. You can’t use this API at new plan space.
 *
 */
export function addTeam(config, params, context) {
    throw new BacklogError("not supported.");
}
/**
 * Get Team チーム情報の取得
 *
 * Returns information about team.
 */
export function getTeam(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "teams/:teamId",
        params,
        context,
    });
}
/**
 * Update Team チーム情報の更新
 *
 * Updates information about team. You can’t use this API at new plan space.
 *
 */
export function updateTeam(config, params, context) {
    throw new BacklogError("not supported.");
}
/**
 * Delete Team チームの削除
 *
 * Deletes team. You can’t use this API at new plan space.
 *
 */
export function deleteTeam(config, params, context) {
    throw new BacklogError("not supported.");
}
/**
 * Get Team Icon チームアイコンの取得
 *
 * Downloads team icon.
 */
export function getTeamIcon(config, params, context) {
    assert(params);
    return requestApiGetFile({
        config,
        path: "teams/:teamId/icon",
        params,
        context,
    });
}
/**
 * Get Project Team List プロジェクトチーム一覧の取得
 *
 * Returns list of project teams.
 */
export function getProjectTeamList(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "projects/:projectIdOrKey/teams",
        params,
        context,
    });
}
/**
 * Add Project Team プロジェクトチームの追加
 *
 * Add team to project.
 */
export function addProjectTeam(config, params, context) {
    assert(params);
    return requestApiPost({
        config,
        path: "projects/:projectIdOrKey/teams",
        params,
        context,
    });
}
/**
 * Delete Project Team プロジェクトチームの削除
 *
 * Removes a team from the project.
 */
export function deleteProjectTeam(config, params, context) {
    assert(params);
    return requestApiDelete({
        config,
        path: "projects/:projectIdOrKey/teams",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogTeamApi.js.map