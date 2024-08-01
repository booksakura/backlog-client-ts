import { requestApiDelete, requestApiGet, requestApiGetFile, requestApiPatch, requestApiPost, } from "../api/BacklogApiEndpoint";
import { assert } from "../utils/BacklogUtil";
/**
 * Get Wiki Page List Wikiページ一覧の取得
 *
 * Returns list of Wiki pages.
 */
export function getWikiPageList(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function countWikiPage(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function getWikiPageTagList(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function addWikiPage(config, params, context) {
    assert(params);
    return requestApiPost({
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
export function getWikiPage(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function updateWikiPage(config, params, context) {
    assert(params);
    return requestApiPatch({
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
export function deleteWikiPage(config, params, context) {
    assert(params);
    return requestApiDelete({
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
export function getListOfWikiAttachments(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function attachFileToWiki(config, params, context) {
    assert(params);
    // TODO: unconfirmed
    return requestApiPost({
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
export function getWikiPageAttachment(config, params, context) {
    assert(params);
    return requestApiGetFile({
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
export function removeWikiAttachment(config, params, context) {
    assert(params);
    return requestApiDelete({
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
export function getListOfSharedFilesOnWiki(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function linkSharedFilesToWiki(config, params, context) {
    assert(params);
    return requestApiPost({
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
export function removeLinkToSharedFileFromWiki(config, params, context) {
    assert(params);
    return requestApiDelete({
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
export function getWikiPageHistory(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function getWikiPageStar(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "wikis/:wikiId/stars",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogWikiApi.js.map