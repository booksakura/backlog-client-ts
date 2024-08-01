"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIssueList = getIssueList;
exports.countIssue = countIssue;
exports.addIssue = addIssue;
exports.getIssue = getIssue;
exports.updateIssue = updateIssue;
exports.deleteIssue = deleteIssue;
exports.getIssueCommentList = getIssueCommentList;
exports.addIssueComment = addIssueComment;
exports.countIssueComment = countIssueComment;
exports.getIssueComment = getIssueComment;
exports.deleteIssueComment = deleteIssueComment;
exports.updateIssueComment = updateIssueComment;
exports.getListOfIssueCommentNotifications = getListOfIssueCommentNotifications;
exports.addIssuecommentNotification = addIssuecommentNotification;
exports.getListOfIssueAttachments = getListOfIssueAttachments;
exports.getIssueAttachment = getIssueAttachment;
exports.deleteIssueAttachment = deleteIssueAttachment;
exports.getIssueParticipantList = getIssueParticipantList;
exports.getListOfIssueLinkedSharedFiles = getListOfIssueLinkedSharedFiles;
exports.linkSharedFilesToIssue = linkSharedFilesToIssue;
exports.removeLinkToSharedFileFromIssue = removeLinkToSharedFileFromIssue;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get Issue List 課題一覧の取得
 *
 * Returns list of issues.
 */
function getIssueList(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues",
        params,
        context,
    });
}
/**
 * Count Issue 課題数の取得
 *
 * Returns number of issues.
 */
function countIssue(config, params, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/count",
        params,
        context: context,
    });
}
/**
 * Add Issue 課題の追加
 *
 * Adds new issue.
 */
function addIssue(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "issues",
        params,
        context,
    });
}
/**
 * Get Issue 課題情報の取得
 *
 * Returns information about issue.
 */
function getIssue(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/:issueIdOrKey",
        params,
        context,
    });
}
/**
 * Update Issue 課題の情報を更新します。
 *
 * Updates information about issue.
 */
function updateIssue(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPatch)({
        config,
        path: "issues/:issueIdOrKey",
        params,
        context,
    });
}
/**
 * Delete Issue 課題の削除
 *
 * Deletes issue.
 */
function deleteIssue(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "issues/:issueIdOrKey",
        params,
        context,
    });
}
/**
 * Get Comment List 課題コメントの取得
 *
 * Returns list of comments in issue.
 */
function getIssueCommentList(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/:issueIdOrKey/comments",
        params,
        context,
    });
}
/**
 * Add Comment 課題コメントの追加
 *
 * Adds a comment to the issue.
 */
function addIssueComment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "issues/:issueIdOrKey/comments",
        params,
        context,
    });
}
/**
 * Count Comment 課題コメント数の取得
 *
 * Returns number of comments in issue.
 */
function countIssueComment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/:issueIdOrKey/comments/count",
        params,
        context: context,
    });
}
/**
 * Get Comment 課題コメントの取得
 *
 * Returns information about comment.
 */
function getIssueComment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/:issueIdOrKey/comments/:commentId",
        params,
        context,
    });
}
/**
 * Delete Comment 課題コメントの削除
 *
 * Delete comment.
 *
 * User can delete own comment.
 */
function deleteIssueComment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "issues/:issueIdOrKey/comments/:commentId",
        params,
        context,
    });
}
/**
 * Update comment 課題コメント情報の更新
 *
 * Updates content of comment.
 *
 * User can update own comment.
 */
function updateIssueComment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPatch)({
        config,
        path: "issues/:issueIdOrKey/comments/:commentId",
        params,
        context,
    });
}
/**
 * Get List of Comment Notifications 課題コメントのお知らせ一覧の取得
 *
 * Returns the list of comment notifications.
 */
function getListOfIssueCommentNotifications(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/:issueIdOrKey/comments/:commentId/notifications",
        params,
        context,
    });
}
/**
 * Add Comment Notification 課題コメントにお知らせを追加
 *
 * Adds notifications to the comment. Only the user who added the comment can add notifications.
 */
function addIssuecommentNotification(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "issues/:issueIdOrKey/comments/:commentId/notifications",
        params,
        context,
    });
}
/**
 * Get List of Issue Attachments 課題添付ファイル一覧の取得
 *
 * Returns the list of issue attachments.
 */
function getListOfIssueAttachments(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/:issueIdOrKey/attachments",
        params,
        context,
    });
}
/**
 * Get Issue Attachment 課題添付ファイルのダウンロード
 *
 * Downloads issue’s attachment file.
 */
function getIssueAttachment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGetFile)({
        config,
        path: "issues/:issueIdOrKey/attachments/:attachmentId",
        params,
        context,
    });
}
/**
 * Delete Issue Attachment 課題添付ファイルの削除
 *
 * Returns the list of issue attachments.
 */
function deleteIssueAttachment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "issues/:issueIdOrKey/attachments/:attachmentId",
        params,
        context,
    });
}
/**
 * Get Issue Participant List 課題共有ファイル一覧の取得
 *
 * Returns list of participants of an issue.
 */
function getIssueParticipantList(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/:issueIdOrKey/participants",
        params,
        context,
    });
}
/**
 * Get List of Linked Shared Files 課題の参加者一覧の取得
 *
 * Returns the list of linked Shared Files to issues.
 */
function getListOfIssueLinkedSharedFiles(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "issues/:issueIdOrKey/sharedFiles",
        params,
        context,
    });
}
/**
 * Link Shared Files to Issue 課題に共有ファイルをリンク
 *
 * Links shared files to issue.
 */
function linkSharedFilesToIssue(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "issues/:issueIdOrKey/sharedFiles",
        params,
        context,
    });
}
/**
 * Remove Link to Shared File from Issue 課題に共有ファイルをリンク
 *
 * Removes link to shared file from issue.
 */
function removeLinkToSharedFileFromIssue(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "issues/:issueIdOrKey/sharedFiles/:id",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogIssueApi.js.map