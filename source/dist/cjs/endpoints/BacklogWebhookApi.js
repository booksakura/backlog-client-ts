"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getListOfWebhooks = getListOfWebhooks;
exports.addWebhook = addWebhook;
exports.getWebhook = getWebhook;
exports.updateWebhook = updateWebhook;
exports.deleteWebhook = deleteWebhook;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get List of Webhooks Webhook一覧の取得
 *
 * Returns list of webhooks.
 */
function getListOfWebhooks(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function addWebhook(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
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
function getWebhook(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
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
function updateWebhook(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPatch)({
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
function deleteWebhook(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/webhooks/:webhookId",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogWebhookApi.js.map