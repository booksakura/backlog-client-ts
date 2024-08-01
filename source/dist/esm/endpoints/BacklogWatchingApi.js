import { requestApiDelete, requestApiGet, requestApiPatch, requestApiPost, requestApiPostNoContent, } from "../api/BacklogApiEndpoint";
import { assert } from "../utils/BacklogUtil";
/**
 * Get Watching List ウォッチ一覧の取得
 *
 * Returns list of your watching issues.
 */
export function getWatchingList(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function countWatching(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function getWatching(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function addWatching(config, params, context) {
    assert(params);
    return requestApiPost({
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
export function updateWatching(config, params, context) {
    assert(params);
    return requestApiPatch({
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
export function deleteWatching(config, params, context) {
    assert(params);
    return requestApiDelete({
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
export function markWatchingAsRead(config, params, context) {
    assert(params);
    return requestApiPostNoContent({
        config,
        path: "watchings/:watchingId/markAsRead",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogWatchingApi.js.map