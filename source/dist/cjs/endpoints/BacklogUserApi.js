"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserList = getUserList;
exports.getUser = getUser;
exports.addUser = addUser;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
exports.getOwnUser = getOwnUser;
exports.getUserIcon = getUserIcon;
exports.getUserRecentUpdates = getUserRecentUpdates;
exports.getReceivedStarList = getReceivedStarList;
exports.countUserReceivedStars = countUserReceivedStars;
exports.getListOfRecentlyViewedIssues = getListOfRecentlyViewedIssues;
exports.addRecentlyViewedIssue = addRecentlyViewedIssue;
exports.getListOfRecentlyViewedProjects = getListOfRecentlyViewedProjects;
exports.getListOfRecentlyViewedWikis = getListOfRecentlyViewedWikis;
exports.addRecentlyViewedWiki = addRecentlyViewedWiki;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogError_1 = require("../errors/BacklogError");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get User List ユーザー一覧の取得
 *
 * Returns list of users in your space.
 */
function getUserList(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function getUser(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function addUser(config, params, context) {
    throw new BacklogError_1.BacklogError("not supported.");
}
/**
 * Update User ユーザーの更新
 *
 * Updates information about user. You can’t use this API at new plan space.
 *
 */
function updateUser(config, params, context) {
    throw new BacklogError_1.BacklogError("not supported.");
}
/**
 * Delete User ユーザーの削除
 *
 * Deletes user from the space. You can’t use this API at new plan space.
 *
 */
function deleteUser(config, params, context) {
    throw new BacklogError_1.BacklogError("not supported.");
}
/**
 * Get Own User 認証ユーザー情報の取得
 *
 * Returns own information about user.
 */
function getOwnUser(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function getUserIcon(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGetFile)({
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
function getUserRecentUpdates(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function getReceivedStarList(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function countUserReceivedStars(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function getListOfRecentlyViewedIssues(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function addRecentlyViewedIssue(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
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
function getListOfRecentlyViewedProjects(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function getListOfRecentlyViewedWikis(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function addRecentlyViewedWiki(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "users/myself/recentlyViewedWikis",
        context: context,
        params,
    });
}
//# sourceMappingURL=BacklogUserApi.js.map