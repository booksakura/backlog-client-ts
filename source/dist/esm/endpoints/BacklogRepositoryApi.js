import { requestApiDelete, requestApiGet, requestApiGetFile, requestApiPatch, requestApiPost, } from "../api/BacklogApiEndpoint";
import { assert } from "../utils/BacklogUtil";
/**
 * Get List of Git Repositories Gitリポジトリ一覧の取得
 *
 * Returns list of Git repositories.
 */
export function getListOfGitRepositories(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function getGitRepository(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function getPullRequestList(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function getNumberOfPullRequests(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function addPullRequest(config, params, context) {
    assert(params);
    return requestApiPost({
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
export function getPullRequest(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function updatePullRequest(config, params, context) {
    assert(params);
    return requestApiPatch({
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
export function getPullRequestComment(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function addPullRequestComment(config, params, context) {
    assert(params);
    return requestApiPost({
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
export function getNumberOfPullRequestComments(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function updatePullRequestCommentInformation(config, params, context) {
    assert(params);
    return requestApiPatch({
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
export function getListOfPullRequestAttachment(config, params, context) {
    assert(params);
    return requestApiGet({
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
export function downloadPullRequestAttachment(config, params, context) {
    assert(params);
    return requestApiGetFile({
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
export function deletePullRequestAttachments(config, params, context) {
    assert(params);
    return requestApiDelete({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/attachments/:attachmentId",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogRepositoryApi.js.map