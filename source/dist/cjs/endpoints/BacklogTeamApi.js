"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getListOfTeams = getListOfTeams;
exports.addTeam = addTeam;
exports.getTeam = getTeam;
exports.updateTeam = updateTeam;
exports.deleteTeam = deleteTeam;
exports.getTeamIcon = getTeamIcon;
exports.getProjectTeamList = getProjectTeamList;
exports.addProjectTeam = addProjectTeam;
exports.deleteProjectTeam = deleteProjectTeam;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogError_1 = require("../errors/BacklogError");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get List of Teams チーム一覧の取得
 *
 * Returns list of teams.
 */
function getListOfTeams(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function addTeam(config, params, context) {
    throw new BacklogError_1.BacklogError("not supported.");
}
/**
 * Get Team チーム情報の取得
 *
 * Returns information about team.
 */
function getTeam(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function updateTeam(config, params, context) {
    throw new BacklogError_1.BacklogError("not supported.");
}
/**
 * Delete Team チームの削除
 *
 * Deletes team. You can’t use this API at new plan space.
 *
 */
function deleteTeam(config, params, context) {
    throw new BacklogError_1.BacklogError("not supported.");
}
/**
 * Get Team Icon チームアイコンの取得
 *
 * Downloads team icon.
 */
function getTeamIcon(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGetFile)({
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
function getProjectTeamList(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function addProjectTeam(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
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
function deleteProjectTeam(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/teams",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogTeamApi.js.map