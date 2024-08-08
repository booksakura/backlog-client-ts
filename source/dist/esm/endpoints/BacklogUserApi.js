import { requestApiGet, requestApiGetFile, requestApiPost, } from "../api/BacklogApiEndpoint";
import { BacklogError } from "../errors/BacklogError";
import { assert } from "../utils/BacklogUtil";
/**
 * Get User List ユーザー一覧の取得
 *
 * Returns list of users in your space.
 */
export function getUserList(config, context) {
    return requestApiGet({
        config,
        path: "users",
        params: undefined,
        context,
    });
}
/**
 * Get User ユーザー情報の取得
 *
 * Returns information about user.
 */
export function getUser(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "users/:userId",
        params,
        context: context,
    });
}
/**
 * Add User ユーザーの追加
 *
 * Adds new user to the space. “Project Administrator” cannot add “Admin” user. You can’t use this API at new plan space.
 *
 */
export function addUser(config, params, context) {
    throw new BacklogError("not supported.");
}
/**
 * Update User ユーザーの更新
 *
 * Updates information about user. You can’t use this API at new plan space.
 *
 */
export function updateUser(config, params, context) {
    throw new BacklogError("not supported.");
}
/**
 * Delete User ユーザーの削除
 *
 * Deletes user from the space. You can’t use this API at new plan space.
 *
 */
export function deleteUser(config, params, context) {
    throw new BacklogError("not supported.");
}
/**
 * Get Own User 認証ユーザー情報の取得
 *
 * Returns own information about user.
 */
export function getOwnUser(config, context) {
    return requestApiGet({
        config,
        path: "users/myself",
        params: undefined,
        context: context,
    });
}
/**
 * Get User Icon ユーザーアイコンの取得
 *
 * Downloads user icon.
 */
export function getUserIcon(config, params, context) {
    assert(params);
    return requestApiGetFile({
        config,
        path: "users/:userId/icon",
        params,
        context,
    });
}
/**
 * Get User Recent Updates ユーザーの最近の活動の取得
 *
 * Returns user’s recent updates
 */
export function getUserRecentUpdates(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "users/:userId/activities",
        params,
        context: context,
    });
}
/**
 * Get Received Star List ユーザーの受け取ったスター一覧の取得
 *
 * Returns the list of stars that user received.
 */
export function getReceivedStarList(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "users/:userId/stars",
        params,
        context: context,
    });
}
/**
 * Count User Received Stars ユーザーの受け取ったスターの数の取得
 *
 * Returns the list of stars that user received.
 */
export function countUserReceivedStars(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "users/:userId/stars/count",
        params,
        context: context,
    });
}
/**
 * Get List of Recently Viewed Issues 自分が最近見た課題一覧の取得
 *
 * Returns list of issues which the user viewed recently.
 */
export function getListOfRecentlyViewedIssues(config, params, context) {
    return requestApiGet({
        config,
        path: "users/myself/recentlyViewedIssues",
        context: context,
        params,
    });
}
/**
 * Add Recently Viewed Issue 自分が最近見た課題の追加
 *
 * Add an issue which the user viewed recently.
 */
export function addRecentlyViewedIssue(config, params, context) {
    assert(params);
    return requestApiPost({
        config,
        path: "users/myself/recentlyViewedIssues",
        context: context,
        params,
    });
}
/**
 * Get List of Recently Viewed Projects 自分が最近見たプロジェクト一覧の取得
 *
 * Returns list of projects which the user viewed recently.
 */
export function getListOfRecentlyViewedProjects(config, params, context) {
    return requestApiGet({
        config,
        path: "users/myself/recentlyViewedProjects",
        context: context,
        params,
    });
}
/**
 * Get List of Recently Viewed Wikis 自分が最近見たWiki一覧の取得
 *
 * Returns list of Wikis which the user viewed recently.
 */
export function getListOfRecentlyViewedWikis(config, params, context) {
    return requestApiGet({
        config,
        path: "users/myself/recentlyViewedWikis",
        context: context,
        params,
    });
}
/**
 * Add Recently Viewed Wiki 自分が最近見たWikiの追加
 *
 * AAdd a wiki which the user viewed recently.
 */
export function addRecentlyViewedWiki(config, params, context) {
    assert(params);
    return requestApiPost({
        config,
        path: "users/myself/recentlyViewedWikis",
        context: context,
        params,
    });
}
//# sourceMappingURL=BacklogUserApi.js.map