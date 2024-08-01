import { requestApiDelete, requestApiGet, requestApiPatch, requestApiPost, } from "../api/BacklogApiEndpoint";
import { assert } from "../utils/BacklogUtil";
/**
 * Get List of Webhooks Webhook一覧の取得
 *
 * Returns list of webhooks.
 */
export function getListOfWebhooks(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "projects/:projectIdOrKey/webhooks",
        params,
        context,
    });
}
/**
 * Add Webhook Webhookの追加
 *
 * Adds new webhook.
 */
export function addWebhook(config, params, context) {
    assert(params);
    return requestApiPost({
        config,
        path: "projects/:projectIdOrKey/webhooks",
        params,
        context,
    });
}
/**
 * Get Webhook Webhook一覧の取得
 *
 * Returns information about webhook.
 */
export function getWebhook(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "projects/:projectIdOrKey/webhooks/:webhookId",
        params,
        context,
    });
}
/**
 * Update Webhook Webhookの更新
 *
 * Updates information about webhook.
 */
export function updateWebhook(config, params, context) {
    assert(params);
    return requestApiPatch({
        config,
        path: "projects/:projectIdOrKey/webhooks/:webhookId",
        params,
        context,
    });
}
/**
 * Delete Webhook Webhookの削除
 *
 * Deletes webhook.
 */
export function deleteWebhook(config, params, context) {
    assert(params);
    return requestApiDelete({
        config,
        path: "projects/:projectIdOrKey/webhooks/:webhookId",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogWebhookApi.js.map