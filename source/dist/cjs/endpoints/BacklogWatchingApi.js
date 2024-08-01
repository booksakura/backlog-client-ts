"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWatchingList = getWatchingList;
exports.countWatching = countWatching;
exports.getWatching = getWatching;
exports.addWatching = addWatching;
exports.updateWatching = updateWatching;
exports.deleteWatching = deleteWatching;
exports.markWatchingAsRead = markWatchingAsRead;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get Watching List ウォッチ一覧の取得
 *
 * Returns list of your watching issues.
 */
function getWatchingList(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "users/:userId/watchings",
        params,
        context,
    });
}
/**
 * Count Watching ウォッチ数の取得
 *
 * Returns the number of your watching issues.
 */
function countWatching(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "users/:userId/watchings/count",
        params,
        context,
    });
}
/**
 * Get Watching ウォッチ情報の取得
 *
 * Returns the information about a watching.
 */
function getWatching(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "watchings/:watchingId",
        params,
        context,
    });
}
/**
 * Add Watching ウォッチの追加
 *
 * Adds a watching. User can add a own watching.
 */
function addWatching(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "watchings",
        params,
        context,
    });
}
/**
 * Update Watching ウォッチの更新
 *
 * Updates a watching. User can update own note.
 */
function updateWatching(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPatch)({
        config,
        path: "watchings/:watchingId",
        params,
        context,
    });
}
/**
 * Delete Watching ウォッチの削除
 *
 * Deletes a own watching. User can delete a own watching.
 */
function deleteWatching(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "watchings/:watchingId",
        params,
        context,
    });
}
/**
 * Mark Watching as Read ウォッチの既読化
 *
 * Mark a watching as read.
 */
function markWatchingAsRead(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPostNoContent)({
        config,
        path: "watchings/:watchingId/markAsRead",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogWatchingApi.js.map