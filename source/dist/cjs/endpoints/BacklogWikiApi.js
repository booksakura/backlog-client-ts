"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWikiPageList = getWikiPageList;
exports.countWikiPage = countWikiPage;
exports.getWikiPageTagList = getWikiPageTagList;
exports.addWikiPage = addWikiPage;
exports.getWikiPage = getWikiPage;
exports.updateWikiPage = updateWikiPage;
exports.deleteWikiPage = deleteWikiPage;
exports.getListOfWikiAttachments = getListOfWikiAttachments;
exports.attachFileToWiki = attachFileToWiki;
exports.getWikiPageAttachment = getWikiPageAttachment;
exports.removeWikiAttachment = removeWikiAttachment;
exports.getListOfSharedFilesOnWiki = getListOfSharedFilesOnWiki;
exports.linkSharedFilesToWiki = linkSharedFilesToWiki;
exports.removeLinkToSharedFileFromWiki = removeLinkToSharedFileFromWiki;
exports.getWikiPageHistory = getWikiPageHistory;
exports.getWikiPageStar = getWikiPageStar;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get Wiki Page List Wikiページ一覧の取得
 *
 * Returns list of Wiki pages.
 */
function getWikiPageList(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "wikis",
        params,
        context,
    });
}
/**
 * Count Wiki Page Wikiページ数の取得
 *
 * Returns number of Wiki pages.
 */
function countWikiPage(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "wikis/count",
        params,
        context,
    });
}
/**
 * Get Wiki Page Tag List Wikiページタグ一覧の取得

 *
 * Returns list of tags that are used in the project.
 */
function getWikiPageTagList(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "wikis/tags",
        params,
        context,
    });
}
/**
 * Add Wiki Page Wikiページの追加
 *
 * Adds new Wiki page.
 */
function addWikiPage(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "wikis",
        params,
        context,
    });
}
/**
 * Get Wiki Page Wikiページ情報の取得
 *
 * Returns information about Wiki page.
 */
function getWikiPage(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "wikis/:wikiId",
        params,
        context,
    });
}
/**
 * Update Wiki Page Wikiページ情報の更新
 *
 * Updates information about Wiki page.
 */
function updateWikiPage(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPatch)({
        config,
        path: "wikis/:wikiId",
        params,
        context,
    });
}
/**
 * Delete Wiki Page Wikiページの削除
 *
 * Deletes Wiki page.
 */
function deleteWikiPage(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "wikis/:wikiId",
        params,
        context,
    });
}
/**
 * Get List of Wiki attachments Wiki添付ファイル一覧の取得
 *
 * Gets list of files attached to Wiki.
 */
function getListOfWikiAttachments(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "wikis/:wikiId/attachments",
        params,
        context,
    });
}
/**
 * Attach File to Wiki Wiki添付ファイルの追加
 *
 * Attaches file to Wiki
 */
function attachFileToWiki(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    // TODO: unconfirmed
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "wikis/:wikiId/attachments",
        params,
        context,
    });
}
/**
 * Get Wiki Page Attachment Wiki添付ファイルのダウンロード
 *
 * Downloads Wiki page’s attachment file.
 */
function getWikiPageAttachment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGetFile)({
        config,
        path: "wikis/:wikiId/attachments/:attachmentId",
        params,
        context,
    });
}
/**
 * Remove Wiki Attachment Wikiページの削除
 *
 * Removes files attached to Wiki.
 */
function removeWikiAttachment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "wikis/:wikiId/attachments/:attachmentId",
        params,
        context,
    });
}
/**
 * Get List of Shared Files on Wiki Wiki共有ファイル一覧の取得
 *
 * Returns the list of Shared Files on Wiki.
 */
function getListOfSharedFilesOnWiki(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "wikis/:wikiId/sharedFiles",
        params,
        context,
    });
}
/**
 * Link Shared Files to Wiki Wikiに共有ファイルをリンク
 *
 * Links Shared Files to Wiki.
 */
function linkSharedFilesToWiki(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "wikis/:wikiId/sharedFiles",
        params,
        context,
    });
}
/**
 * Remove Link to Shared File from Wiki Wikiの共有ファイルのリンクを解除
 *
 * Removes link to shared file from Wiki.
 */
function removeLinkToSharedFileFromWiki(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "wikis/:wikiId/sharedFiles/:id",
        params,
        context,
    });
}
/**
 * Get Wiki Page History Wikiページ更新履歴一覧の取得
 *
 * Returns history of Wiki page.
 */
function getWikiPageHistory(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "wikis/:wikiId/history",
        params,
        context,
    });
}
/**
 * Get Wiki Page Star Wikiページのスター一覧の取得
 *
 * Returns list of stars received on the Wiki page.
 */
function getWikiPageStar(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "wikis/:wikiId/stars",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogWikiApi.js.map