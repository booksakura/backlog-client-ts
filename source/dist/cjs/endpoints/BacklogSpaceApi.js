"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSpace = getSpace;
exports.getRecentUpdates = getRecentUpdates;
exports.getSpaceLogo = getSpaceLogo;
exports.getSpaceNotification = getSpaceNotification;
exports.updateSpaceNotification = updateSpaceNotification;
exports.getSpaceDiskUsage = getSpaceDiskUsage;
exports.postAttachmentFile = postAttachmentFile;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get Space スペース情報の取得
 *
 * Returns information about your space.
 */
function getSpace(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "space",
        params: undefined,
        context,
    });
}
/**
 * Get Recent Updates 最近の更新の取得
 *
 * Returns recent updates in your space.
 */
function getRecentUpdates(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "space/activities",
        params,
        context,
    });
}
/**
 * Get Space Logo スペースアイコン画像の取得
 *
 * Returns logo image of your space.
 */
function getSpaceLogo(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiGetFile)({
        config,
        path: "space/image",
        params: undefined,
        context,
    });
}
/**
 * Get Space Notification スペースのお知らせの取得
 *
 * Returns space notification.
 */
function getSpaceNotification(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "space/notification",
        params: undefined,
        context,
    });
}
/**
 * Update Space Notification スペースのお知らせの更新
 *
 * Updates space notification.
 */
function updateSpaceNotification(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPut)({
        config,
        path: "space/notification",
        params,
        context,
    });
}
/**
 * Get Space Disk Usage スペースの容量使用状況の取得
 *
 * Returns information about space disk usage.
 */
function getSpaceDiskUsage(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "space/diskUsage",
        params: undefined,
        context,
    });
}
/**
 * Post Attachment File 添付ファイルの送信
 *
 * Posts an attachment file for issue or wiki. Returns id of the attachment file.
 *
 * The file will be deleted after it has been attached. If attachment fails, the file will be deleted an hour later.
 */
function postAttachmentFile(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    const data = new FormData();
    const { contents, filename } = (0, BacklogApiEndpoint_1.createUploadParam)({ params });
    data.append("file", contents, filename);
    return (0, BacklogApiEndpoint_1.requestApiPostData)({
        config,
        path: "space/attachment",
        params: data,
        context,
    });
}
//# sourceMappingURL=BacklogSpaceApi.js.map