import { requestApiGet, requestApiPost, requestApiPostNoContent, } from "../api/BacklogApiEndpoint";
import { assert } from "../utils/BacklogUtil";
/**
 * Get Notification お知らせ一覧の取得
 *
 * Returns own notifications.
 */
export function getNotification(config, params, context) {
    return requestApiGet({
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
export function countNotification(config, params, context) {
    return requestApiGet({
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
export function resetUnreadNotificationCount(config, context) {
    return requestApiPost({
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
export function readNotification(config, params, context) {
    assert(params);
    return requestApiPostNoContent({
        config,
        path: "notifications/:id/markAsRead",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogNotificationApi.js.map