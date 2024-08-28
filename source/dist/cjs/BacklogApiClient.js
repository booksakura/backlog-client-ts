"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiClient = void 0;
const BacklogActivityApi_1 = require("./endpoints/BacklogActivityApi");
const BacklogGroupApi_1 = require("./endpoints/BacklogGroupApi");
const BacklogIssueApi_1 = require("./endpoints/BacklogIssueApi");
const BacklogLicenseApi_1 = require("./endpoints/BacklogLicenseApi");
const BacklogNotificationApi_1 = require("./endpoints/BacklogNotificationApi");
const BacklogProjectApi_1 = require("./endpoints/BacklogProjectApi");
const BacklogProjectApi_2 = require("./endpoints/BacklogProjectApi");
const BacklogRateLimitApi_1 = require("./endpoints/BacklogRateLimitApi");
const BacklogRepositoryApi_1 = require("./endpoints/BacklogRepositoryApi");
const BacklogSpaceApi_1 = require("./endpoints/BacklogSpaceApi");
const BacklogStarApi_1 = require("./endpoints/BacklogStarApi");
const BacklogTeamApi_1 = require("./endpoints/BacklogTeamApi");
const BacklogUserApi_1 = require("./endpoints/BacklogUserApi");
const BacklogUserApi_2 = require("./endpoints/BacklogUserApi");
const BacklogWatchingApi_1 = require("./endpoints/BacklogWatchingApi");
const BacklogWebhookApi_1 = require("./endpoints/BacklogWebhookApi");
const BacklogWikiApi_1 = require("./endpoints/BacklogWikiApi");
const BacklogUtil_1 = require("./utils/BacklogUtil");
class BacklogApiClient {
    config;
    constructor(options) {
        (0, BacklogUtil_1.assert)(options);
        (0, BacklogUtil_1.assert)(options.config);
        this.config = options.config;
        (0, BacklogUtil_1.loadBacklogMetadata)();
    }
    getSpace(context) {
        return this.currying(BacklogSpaceApi_1.getSpace)(context);
    }
    getRecentUpdates(params, context) {
        return this.currying(BacklogSpaceApi_1.getRecentUpdates)(params, context);
    }
    getActivity(params, context) {
        return this.currying(BacklogActivityApi_1.getActivity)(params, context);
    }
    getSpaceLogo(context) {
        return this.currying(BacklogSpaceApi_1.getSpaceLogo)(context);
    }
    getSpaceNotification(context) {
        return this.currying(BacklogSpaceApi_1.getSpaceNotification)(context);
    }
    updateSpaceNotification(params, context) {
        return this.currying(BacklogSpaceApi_1.updateSpaceNotification)(params, context);
    }
    getSpaceDiskUsage(context) {
        return this.currying(BacklogSpaceApi_1.getSpaceDiskUsage)(context);
    }
    postAttachmentFile(params, context) {
        return this.currying(BacklogSpaceApi_1.postAttachmentFile)(params, context);
    }
    getUserList(context) {
        return this.currying(BacklogUserApi_1.getUserList)(context);
    }
    getUser(params, context) {
        return this.currying(BacklogUserApi_1.getUser)(params, context);
    }
    addUser(params, context) {
        return this.currying(BacklogUserApi_1.addUser)(params, context);
    }
    updateUser(params, context) {
        return this.currying(BacklogUserApi_1.updateUser)(params, context);
    }
    deleteUser(params, context) {
        return this.currying(BacklogUserApi_1.deleteUser)(params, context);
    }
    getOwnUser(context) {
        return this.currying(BacklogUserApi_1.getOwnUser)(context);
    }
    getUserIcon(params, context) {
        return this.currying(BacklogUserApi_2.getUserIcon)(params, context);
    }
    getUserRecentUpdates(params, context) {
        return this.currying(BacklogUserApi_1.getUserRecentUpdates)(params, context);
    }
    getReceivedStarList(params, context) {
        return this.currying(BacklogUserApi_1.getReceivedStarList)(params, context);
    }
    countUserReceivedStars(params, context) {
        return this.currying(BacklogUserApi_1.countUserReceivedStars)(params, context);
    }
    getListOfRecentlyViewedIssues(params, context) {
        return this.currying(BacklogUserApi_1.getListOfRecentlyViewedIssues)(params, context);
    }
    addRecentlyViewedIssue(params, context) {
        return this.currying(BacklogUserApi_1.addRecentlyViewedIssue)(params, context);
    }
    getListOfRecentlyViewedProjects(params, context) {
        return this.currying(BacklogUserApi_1.getListOfRecentlyViewedProjects)(params, context);
    }
    getListOfRecentlyViewedWikis(params, context) {
        return this.currying(BacklogUserApi_1.getListOfRecentlyViewedWikis)(params, context);
    }
    addRecentlyViewedWiki(params, context) {
        return this.currying(BacklogUserApi_1.addRecentlyViewedWiki)(params, context);
    }
    /** @deprecated */
    getListOfGroups(params, context) {
        return this.currying(BacklogGroupApi_1.getListOfGroups)(params, context);
    }
    /** @deprecated */
    addGroup(params, context) {
        return this.currying(BacklogGroupApi_1.addGroup)(params, context);
    }
    /** @deprecated */
    getGroup(params, context) {
        return this.currying(BacklogGroupApi_1.getGroup)(params, context);
    }
    /** @deprecated */
    updateGroup(params, context) {
        return this.currying(BacklogGroupApi_1.updateGroup)(params, context);
    }
    /** @deprecated */
    deleteGroup(params, context) {
        return this.currying(BacklogGroupApi_1.deleteGroup)(params, context);
    }
    /** @deprecated */
    getStatusList(params, context) {
        return this.currying(BacklogProjectApi_1.getStatusList)(params, context);
    }
    getStatusListOfProject(params, context) {
        return this.currying(BacklogProjectApi_1.getStatusListOfProject)(params, context);
    }
    getPriorityList(context) {
        return this.currying(BacklogProjectApi_1.getPriorityList)(context);
    }
    getResolutionList(context) {
        return this.currying(BacklogProjectApi_1.getResolutionList)(context);
    }
    getProjectList(params, context) {
        return this.currying(BacklogProjectApi_1.getProjectList)(params, context);
    }
    addProject(params, context) {
        return this.currying(BacklogProjectApi_1.addProject)(params, context);
    }
    getProject(params, context) {
        return this.currying(BacklogProjectApi_1.getProject)(params, context);
    }
    updateProject(params, context) {
        return this.currying(BacklogProjectApi_1.updateProject)(params, context);
    }
    deleteProject(params, context) {
        return this.currying(BacklogProjectApi_1.deleteProject)(params, context);
    }
    getProjectIcon(params, context) {
        return this.currying(BacklogProjectApi_1.getProjectIcon)(params, context);
    }
    getProjectRecentUpdates(params, context) {
        return this.currying(BacklogProjectApi_1.getProjectRecentUpdates)(params, context);
    }
    addProjectUser(params, context) {
        return this.currying(BacklogProjectApi_1.addProjectUser)(params, context);
    }
    getProjectUserList(params, context) {
        return this.currying(BacklogProjectApi_2.getProjectUserList)(params, context);
    }
    deleteProjectUser(params, context) {
        return this.currying(BacklogProjectApi_1.deleteProjectUser)(params, context);
    }
    addProjectAdministrator(params, context) {
        return this.currying(BacklogProjectApi_1.addProjectAdministrator)(params, context);
    }
    getListOfProjectAdministrators(params, context) {
        return this.currying(BacklogProjectApi_1.getListOfProjectAdministrators)(params, context);
    }
    deleteProjectAdministrator(params, context) {
        return this.currying(BacklogProjectApi_1.deleteProjectAdministrator)(params, context);
    }
    addStatus(params, context) {
        return this.currying(BacklogProjectApi_1.addStatus)(params, context);
    }
    updateStatus(params, context) {
        return this.currying(BacklogProjectApi_1.updateStatus)(params, context);
    }
    deleteStatus(params, context) {
        return this.currying(BacklogProjectApi_1.deleteStatus)(params, context);
    }
    updateOrderOfStatus(params, context) {
        return this.currying(BacklogProjectApi_1.updateOrderOfStatus)(params, context);
    }
    getIssueTypeList(params, context) {
        return this.currying(BacklogProjectApi_1.getIssueTypeList)(params, context);
    }
    addIssueType(params, context) {
        return this.currying(BacklogProjectApi_1.addIssueType)(params, context);
    }
    updateIssueType(params, context) {
        return this.currying(BacklogProjectApi_1.updateIssueType)(params, context);
    }
    deleteIssueType(params, context) {
        return this.currying(BacklogProjectApi_1.deleteIssueType)(params, context);
    }
    getCategoryList(params, context) {
        return this.currying(BacklogProjectApi_1.getCategoryList)(params, context);
    }
    addCategory(params, context) {
        return this.currying(BacklogProjectApi_1.addCategory)(params, context);
    }
    updateCategory(params, context) {
        return this.currying(BacklogProjectApi_1.updateCategory)(params, context);
    }
    deleteCategory(params, context) {
        return this.currying(BacklogProjectApi_1.deleteCategory)(params, context);
    }
    getVersionMilestoneList(params, context) {
        return this.currying(BacklogProjectApi_1.getVersionMilestoneList)(params, context);
    }
    addVersionMilestone(params, context) {
        return this.currying(BacklogProjectApi_1.addVersionMilestone)(params, context);
    }
    updateVersionMilestone(params, context) {
        return this.currying(BacklogProjectApi_1.updateVersionMilestone)(params, context);
    }
    deleteVersion(params, context) {
        return this.currying(BacklogProjectApi_1.deleteVersion)(params, context);
    }
    getCustomFieldList(params, context) {
        return this.currying(BacklogProjectApi_1.getCustomFieldList)(params, context);
    }
    addCustomField(params, context) {
        return this.currying(BacklogProjectApi_1.addCustomField)(params, context);
    }
    updateCustomField(params, context) {
        return this.currying(BacklogProjectApi_1.updateCustomField)(params, context);
    }
    deleteCustomField(params, context) {
        return this.currying(BacklogProjectApi_1.deleteCustomField)(params, context);
    }
    addListItemForListTypeCustomField(params, context) {
        return this.currying(BacklogProjectApi_1.addListItemForListTypeCustomField)(params, context);
    }
    updateListItemForListTypeCustomField(params, context) {
        return this.currying(BacklogProjectApi_1.updateListItemForListTypeCustomField)(params, context);
    }
    deleteListItemForListTypeCustomField(params, context) {
        return this.currying(BacklogProjectApi_1.deleteListItemForListTypeCustomField)(params, context);
    }
    getListOfSharedFiles(params, context) {
        return this.currying(BacklogProjectApi_1.getListOfSharedFiles)(params, context);
    }
    getFile(params, context) {
        return this.currying(BacklogProjectApi_1.getFile)(params, context);
    }
    getProjectDiskUsage(params, context) {
        return this.currying(BacklogProjectApi_1.getProjectDiskUsage)(params, context);
    }
    getListOfWebhooks(params, context) {
        return this.currying(BacklogWebhookApi_1.getListOfWebhooks)(params, context);
    }
    addWebhook(params, context) {
        return this.currying(BacklogWebhookApi_1.addWebhook)(params, context);
    }
    getWebhook(params, context) {
        return this.currying(BacklogWebhookApi_1.getWebhook)(params, context);
    }
    updateWebhook(params, context) {
        return this.currying(BacklogWebhookApi_1.updateWebhook)(params, context);
    }
    deleteWebhook(params, context) {
        return this.currying(BacklogWebhookApi_1.deleteWebhook)(params, context);
    }
    getIssueList(params, context) {
        return this.currying(BacklogIssueApi_1.getIssueList)(params, context);
    }
    countIssue(params, context) {
        return this.currying(BacklogIssueApi_1.countIssue)(params, context);
    }
    addIssue(params, context) {
        return this.currying(BacklogIssueApi_1.addIssue)(params, context);
    }
    getIssue(params, context) {
        return this.currying(BacklogIssueApi_1.getIssue)(params, context);
    }
    updateIssue(params, context) {
        return this.currying(BacklogIssueApi_1.updateIssue)(params, context);
    }
    deleteIssue(params, context) {
        return this.currying(BacklogIssueApi_1.deleteIssue)(params, context);
    }
    getIssueCommentList(params, context) {
        return this.currying(BacklogIssueApi_1.getIssueCommentList)(params, context);
    }
    addIssueComment(params, context) {
        return this.currying(BacklogIssueApi_1.addIssueComment)(params, context);
    }
    countIssueComment(params, context) {
        return this.currying(BacklogIssueApi_1.countIssueComment)(params, context);
    }
    getIssueComment(params, context) {
        return this.currying(BacklogIssueApi_1.getIssueComment)(params, context);
    }
    deleteIssueComment(params, context) {
        return this.currying(BacklogIssueApi_1.deleteIssueComment)(params, context);
    }
    updateIssueComment(params, context) {
        return this.currying(BacklogIssueApi_1.updateIssueComment)(params, context);
    }
    getListOfIssueCommentNotifications(params, context) {
        return this.currying(BacklogIssueApi_1.getListOfIssueCommentNotifications)(params, context);
    }
    addIssuecommentNotification(params, context) {
        return this.currying(BacklogIssueApi_1.addIssuecommentNotification)(params, context);
    }
    getListOfIssueAttachments(params, context) {
        return this.currying(BacklogIssueApi_1.getListOfIssueAttachments)(params, context);
    }
    getIssueAttachment(params, context) {
        return this.currying(BacklogIssueApi_1.getIssueAttachment)(params, context);
    }
    deleteIssueAttachment(params, context) {
        return this.currying(BacklogIssueApi_1.deleteIssueAttachment)(params, context);
    }
    getIssueParticipantList(params, context) {
        return this.currying(BacklogIssueApi_1.getIssueParticipantList)(params, context);
    }
    getListOfIssueLinkedSharedFiles(params, context) {
        return this.currying(BacklogIssueApi_1.getListOfIssueLinkedSharedFiles)(params, context);
    }
    linkSharedFilesToIssue(params, context) {
        return this.currying(BacklogIssueApi_1.linkSharedFilesToIssue)(params, context);
    }
    removeLinkToSharedFileFromIssue(params, context) {
        return this.currying(BacklogIssueApi_1.removeLinkToSharedFileFromIssue)(params, context);
    }
    getWikiPageList(params, context) {
        return this.currying(BacklogWikiApi_1.getWikiPageList)(params, context);
    }
    countWikiPage(params, context) {
        return this.currying(BacklogWikiApi_1.countWikiPage)(params, context);
    }
    getWikiPageTagList(params, context) {
        return this.currying(BacklogWikiApi_1.getWikiPageTagList)(params, context);
    }
    addWikiPage(params, context) {
        return this.currying(BacklogWikiApi_1.addWikiPage)(params, context);
    }
    getWikiPage(params, context) {
        return this.currying(BacklogWikiApi_1.getWikiPage)(params, context);
    }
    updateWikiPage(params, context) {
        return this.currying(BacklogWikiApi_1.updateWikiPage)(params, context);
    }
    deleteWikiPage(params, context) {
        return this.currying(BacklogWikiApi_1.deleteWikiPage)(params, context);
    }
    getListOfWikiAttachments(params, context) {
        return this.currying(BacklogWikiApi_1.getListOfWikiAttachments)(params, context);
    }
    attachFileToWiki(params, context) {
        return this.currying(BacklogWikiApi_1.attachFileToWiki)(params, context);
    }
    getWikiPageAttachment(params, context) {
        return this.currying(BacklogWikiApi_1.getWikiPageAttachment)(params, context);
    }
    removeWikiAttachment(params, context) {
        return this.currying(BacklogWikiApi_1.removeWikiAttachment)(params, context);
    }
    getListOfSharedFilesOnWiki(params, context) {
        return this.currying(BacklogWikiApi_1.getListOfSharedFilesOnWiki)(params, context);
    }
    linkSharedFilesToWiki(params, context) {
        return this.currying(BacklogWikiApi_1.linkSharedFilesToWiki)(params, context);
    }
    removeLinkToSharedFileFromWiki(params, context) {
        return this.currying(BacklogWikiApi_1.removeLinkToSharedFileFromWiki)(params, context);
    }
    getWikiPageHistory(params, context) {
        return this.currying(BacklogWikiApi_1.getWikiPageHistory)(params, context);
    }
    getWikiPageStar(params, context) {
        return this.currying(BacklogWikiApi_1.getWikiPageStar)(params, context);
    }
    addStar(params, context) {
        return this.currying(BacklogStarApi_1.addStar)(params, context);
    }
    getNotification(params, context) {
        return this.currying(BacklogNotificationApi_1.getNotification)(params, context);
    }
    countNotification(params, context) {
        return this.currying(BacklogNotificationApi_1.countNotification)(params, context);
    }
    resetUnreadNotificationCount(context) {
        return this.currying(BacklogNotificationApi_1.resetUnreadNotificationCount)(context);
    }
    readNotification(params, context) {
        return this.currying(BacklogNotificationApi_1.readNotification)(params, context);
    }
    getListOfGitRepositories(params, context) {
        return this.currying(BacklogRepositoryApi_1.getListOfGitRepositories)(params, context);
    }
    getGitRepository(params, context) {
        return this.currying(BacklogRepositoryApi_1.getGitRepository)(params, context);
    }
    getPullRequestList(params, context) {
        return this.currying(BacklogRepositoryApi_1.getPullRequestList)(params, context);
    }
    getNumberOfPullRequests(params, context) {
        return this.currying(BacklogRepositoryApi_1.getNumberOfPullRequests)(params, context);
    }
    addPullRequest(params, context) {
        return this.currying(BacklogRepositoryApi_1.addPullRequest)(params, context);
    }
    getPullRequest(params, context) {
        return this.currying(BacklogRepositoryApi_1.getPullRequest)(params, context);
    }
    updatePullRequest(params, context) {
        return this.currying(BacklogRepositoryApi_1.updatePullRequest)(params, context);
    }
    getPullRequestComment(params, context) {
        return this.currying(BacklogRepositoryApi_1.getPullRequestComment)(params, context);
    }
    addPullRequestComment(params, context) {
        return this.currying(BacklogRepositoryApi_1.addPullRequestComment)(params, context);
    }
    getNumberOfPullRequestComments(params, context) {
        return this.currying(BacklogRepositoryApi_1.getNumberOfPullRequestComments)(params, context);
    }
    updatePullRequestCommentInformation(params, context) {
        return this.currying(BacklogRepositoryApi_1.updatePullRequestCommentInformation)(params, context);
    }
    getListOfPullRequestAttachment(params, context) {
        return this.currying(BacklogRepositoryApi_1.getListOfPullRequestAttachment)(params, context);
    }
    downloadPullRequestAttachment(params, context) {
        return this.currying(BacklogRepositoryApi_1.downloadPullRequestAttachment)(params, context);
    }
    deletePullRequestAttachments(params, context) {
        return this.currying(BacklogRepositoryApi_1.deletePullRequestAttachments)(params, context);
    }
    getWatchingList(params, context) {
        return this.currying(BacklogWatchingApi_1.getWatchingList)(params, context);
    }
    countWatching(params, context) {
        return this.currying(BacklogWatchingApi_1.countWatching)(params, context);
    }
    getWatching(params, context) {
        return this.currying(BacklogWatchingApi_1.getWatching)(params, context);
    }
    addWatching(params, context) {
        return this.currying(BacklogWatchingApi_1.addWatching)(params, context);
    }
    updateWatching(params, context) {
        return this.currying(BacklogWatchingApi_1.updateWatching)(params, context);
    }
    deleteWatching(params, context) {
        return this.currying(BacklogWatchingApi_1.deleteWatching)(params, context);
    }
    markWatchingAsRead(params, context) {
        return this.currying(BacklogWatchingApi_1.markWatchingAsRead)(params, context);
    }
    /** @deprecated */
    getProjectGroupList(params, context) {
        return this.currying(BacklogGroupApi_1.getProjectGroupList)(params, context);
    }
    /** @deprecated */
    addProjectGroup(params, context) {
        return this.currying(BacklogGroupApi_1.addProjectGroup)(params, context);
    }
    /** @deprecated */
    deleteProjectGroup(params, context) {
        return this.currying(BacklogGroupApi_1.deleteProjectGroup)(params, context);
    }
    /** @deprecated */
    getGroupIcon(params, context) {
        return this.currying(BacklogGroupApi_1.getGroupIcon)(params, context);
    }
    getLicence(context) {
        return this.currying(BacklogLicenseApi_1.getLicence)(context);
    }
    getListOfTeams(params, context) {
        return this.currying(BacklogTeamApi_1.getListOfTeams)(params, context);
    }
    addTeam(params, context) {
        return this.currying(BacklogTeamApi_1.addTeam)(params, context);
    }
    getTeam(params, context) {
        return this.currying(BacklogTeamApi_1.getTeam)(params, context);
    }
    updateTeam(params, context) {
        return this.currying(BacklogTeamApi_1.updateTeam)(params, context);
    }
    deleteTeam(params, context) {
        return this.currying(BacklogTeamApi_1.deleteTeam)(params, context);
    }
    getTeamIcon(params, context) {
        return this.currying(BacklogTeamApi_1.getTeamIcon)(params, context);
    }
    getProjectTeamList(params, context) {
        return this.currying(BacklogTeamApi_1.getProjectTeamList)(params, context);
    }
    addProjectTeam(params, context) {
        return this.currying(BacklogTeamApi_1.addProjectTeam)(params, context);
    }
    deleteProjectTeam(params, context) {
        return this.currying(BacklogTeamApi_1.deleteProjectTeam)(params, context);
    }
    getRateLimit(context) {
        return this.currying(BacklogRateLimitApi_1.getRateLimit)(context);
    }
    currying(func) {
        return (...args) => func(this.config, ...args);
    }
}
exports.BacklogApiClient = BacklogApiClient;
//# sourceMappingURL=BacklogApiClient.js.map