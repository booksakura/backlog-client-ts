"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getListOfGroups = getListOfGroups;
exports.addGroup = addGroup;
exports.getGroup = getGroup;
exports.updateGroup = updateGroup;
exports.deleteGroup = deleteGroup;
exports.getProjectGroupList = getProjectGroupList;
exports.addProjectGroup = addProjectGroup;
exports.deleteProjectGroup = deleteProjectGroup;
exports.getGroupIcon = getGroupIcon;
const BacklogError_1 = require("../errors/BacklogError");
/**
 * Get List of Groups グループ一覧の取得
 *
 * Returns list of groups.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get List of Teams.
 */
function getListOfGroups(config, params, context) {
    throw new BacklogError_1.BacklogError("not supported.");
}
/**
 * Add Group グループの追加
 *
 * Adds new group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Add Team.
 */
function addGroup(config, params, context) {
    throw new BacklogError_1.BacklogError("not supported.");
}
/**
 * Get Group グループ情報の取得
 *
 * Returns information about group.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Team.
 */
function getGroup(config, params, context) {
    throw new BacklogError_1.BacklogError("Method not implemented.");
}
/**
 * Update Group グループ情報の更新
 *
 * Updates information about group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Update Team.
 */
function updateGroup(config, params, context) {
    throw new BacklogError_1.BacklogError("Method not implemented.");
}
/**
 * Delete Group グループの削除
 *
 * Deletes group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Delete Team.
 */
function deleteGroup(config, params, context) {
    throw new BacklogError_1.BacklogError("Method not implemented.");
}
/**
 * Get Project Group List プロジェクトグループ一覧の取得
 *
 * Returns list of project groups.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Project Team List.
 */
function getProjectGroupList(config, params, context) {
    throw new BacklogError_1.BacklogError("Method not implemented.");
}
/**
 * Add Project Group プロジェクトグループの追加
 *
 * Add group to project.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Add Project Team.
 */
function addProjectGroup(config, params, context) {
    throw new BacklogError_1.BacklogError("Method not implemented.");
}
/**
 * Delete Project Group プロジェクトグループの削除
 *
 * Removes a group from the project.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Delete Project Team.
 */
function deleteProjectGroup(config, params, context) {
    throw new BacklogError_1.BacklogError("Method not implemented.");
}
/**
 * Get Group Icon グループアイコンの取得
 *
 * Downloads group icon.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Team Icon.
 */
function getGroupIcon(config, params, context) {
    throw new BacklogError_1.BacklogError("Method not implemented.");
}
//# sourceMappingURL=BacklogGroupApi.js.map