"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getListOfGitRepositories = getListOfGitRepositories;
exports.getGitRepository = getGitRepository;
exports.getPullRequestList = getPullRequestList;
exports.getNumberOfPullRequests = getNumberOfPullRequests;
exports.addPullRequest = addPullRequest;
exports.getPullRequest = getPullRequest;
exports.updatePullRequest = updatePullRequest;
exports.getPullRequestComment = getPullRequestComment;
exports.addPullRequestComment = addPullRequestComment;
exports.getNumberOfPullRequestComments = getNumberOfPullRequestComments;
exports.updatePullRequestCommentInformation = updatePullRequestCommentInformation;
exports.getListOfPullRequestAttachment = getListOfPullRequestAttachment;
exports.downloadPullRequestAttachment = downloadPullRequestAttachment;
exports.deletePullRequestAttachments = deletePullRequestAttachments;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get List of Git Repositories Gitリポジトリ一覧の取得
 *
 * Returns list of Git repositories.
 */
function getListOfGitRepositories(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/git/repositories",
        params,
        context,
    });
}
/**
 * Get Git Repository Gitリポジトリの取得
 *
 * Returns Git repository.
 */
function getGitRepository(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName",
        params,
        context,
    });
}
/**
 * Get Pull Request List プルリクエスト一覧の取得
 *
 * Returns list of pull requests.
 */
function getPullRequestList(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests",
        params,
        context,
    });
}
/**
 * Get Number of Pull Requests プルリクエスト数の取得
 *
 * Returns number of pull requests.
 */
function getNumberOfPullRequests(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/count",
        params,
        context,
    });
}
/**
 * Add Pull Request プルリクエストの追加
 *
 * Adds pull requests.
 */
function addPullRequest(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests",
        params,
        context,
    });
}
/**
 * Get Pull Request プルリクエストの取得
 *
 * Returns pull reuqest.
 */
function getPullRequest(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number",
        params,
        context,
    });
}
/**
 * Update Pull Request プルリクエストの追加
 *
 * Updates pull requests.
 */
function updatePullRequest(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPatch)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number",
        params,
        context,
    });
}
/**
 * Get Pull Request Comment プルリクエストコメントの取得
 *
 * Returns list of pull request comments.
 */
function getPullRequestComment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/comments",
        params,
        context,
    });
}
/**
 * Add Pull Request Comment プルリクエストコメントの追加
 *
 * Adds comments on pull requests.
 */
function addPullRequestComment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/comments",
        params,
        context,
    });
}
/**
 * Get Number of Pull Request Comments プルリクエストコメント数の取得
 *
 * Returns number of comments on pull requests.
 */
function getNumberOfPullRequestComments(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/comments/count",
        params,
        context,
    });
}
/**
 * Update Pull Request Comment Information プルリクエストコメント情報の更新
 *
 * Updates pull request comment information.
 *
 * Authenticated user can update his own comments.
 */
function updatePullRequestCommentInformation(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPatch)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/comments/:commentId",
        params,
        context,
    });
}
/**
 * Get List of Pull Request Attachment プルリクエスト添付ファイル一覧の取得
 *
 * Returns list of attached files on pull requests.
 */
function getListOfPullRequestAttachment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/attachments",
        params,
        context,
    });
}
/**
 * Download Pull Request Attachment プルリクエスト添付ファイルのダウンロード
 *
 * Downloads attached files on pull requests.
 */
function downloadPullRequestAttachment(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGetFile)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/attachments/:attachmentId",
        params,
        context,
    });
}
/**
 * Delete Pull Request Attachments プルリクエスト添付ファイルの削除
 *
 * Deletes attached files on pull requests.
 */
function deletePullRequestAttachments(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/attachments/:attachmentId",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogRepositoryApi.js.map