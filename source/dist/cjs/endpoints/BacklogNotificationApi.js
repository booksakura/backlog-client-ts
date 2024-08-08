"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNotification = getNotification;
exports.countNotification = countNotification;
exports.resetUnreadNotificationCount = resetUnreadNotificationCount;
exports.readNotification = readNotification;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get Notification お知らせ一覧の取得
 *
 * Returns own notifications.
 */
function getNotification(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "notifications",
        params,
        context,
    });
}
/**
 * Count Notification お知らせ数の取得
 *
 * Returns number of Notifications.
 */
function countNotification(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "notifications/count",
        params,
        context,
    });
}
/**
 * Reset Unread Notification Count お知らせ数の取得
 *
 * Resets unread Notification count.
 */
function resetUnreadNotificationCount(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "notifications/markAsRead",
        params: undefined,
        context,
    });
}
/**
 * Changes notifications read. お知らせの既読化
 *
 * Changes notifications read.
 */
function readNotification(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPostNoContent)({
        config,
        path: "notifications/:id/markAsRead",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogNotificationApi.js.map