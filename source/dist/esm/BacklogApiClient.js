import { getActivity } from "./endpoints/BacklogActivityApi";
import { addGroup, addProjectGroup, deleteGroup, deleteProjectGroup, getGroup, getGroupIcon, getListOfGroups, getProjectGroupList, updateGroup, } from "./endpoints/BacklogGroupApi";
import { addIssue, addIssueComment, addIssuecommentNotification, countIssue, countIssueComment, deleteIssue, deleteIssueAttachment, deleteIssueComment, getIssue, getIssueAttachment, getIssueComment, getIssueCommentList, getIssueList, getIssueParticipantList, getListOfIssueAttachments, getListOfIssueCommentNotifications, getListOfIssueLinkedSharedFiles, linkSharedFilesToIssue, removeLinkToSharedFileFromIssue, updateIssue, updateIssueComment, } from "./endpoints/BacklogIssueApi";
import { getLicence } from "./endpoints/BacklogLicenseApi";
import { countNotification, getNotification, readNotification, resetUnreadNotificationCount, } from "./endpoints/BacklogNotificationApi";
import { addCategory, addCustomField, addIssueType, addListItemForListTypeCustomField, addProject, addProjectAdministrator, addProjectUser, addStatus, addVersionMilestone, deleteCategory, deleteCustomField, deleteIssueType, deleteListItemForListTypeCustomField, deleteProject, deleteProjectAdministrator, deleteProjectUser, deleteStatus, deleteVersion, getCategoryList, getCustomFieldList, getFile, getIssueTypeList, getListOfProjectAdministrators, getListOfSharedFiles, getPriorityList, getProject, getProjectDiskUsage, getProjectIcon, getProjectList, getProjectRecentUpdates, getResolutionList, getStatusList, getStatusListOfProject, getVersionMilestoneList, updateCategory, updateCustomField, updateIssueType, updateListItemForListTypeCustomField, updateOrderOfStatus, updateProject, updateStatus, updateVersionMilestone, } from "./endpoints/BacklogProjectApi";
import { getProjectUserList } from "./endpoints/BacklogProjectApi";
import { getRateLimit } from "./endpoints/BacklogRateLimitApi";
import { addPullRequest, addPullRequestComment, deletePullRequestAttachments, downloadPullRequestAttachment, getGitRepository, getListOfGitRepositories, getListOfPullRequestAttachment, getNumberOfPullRequestComments, getNumberOfPullRequests, getPullRequest, getPullRequestComment, getPullRequestList, updatePullRequest, updatePullRequestCommentInformation, } from "./endpoints/BacklogRepositoryApi";
import { getRecentUpdates, getSpace, getSpaceDiskUsage, getSpaceLogo, getSpaceNotification, postAttachmentFile, updateSpaceNotification, } from "./endpoints/BacklogSpaceApi";
import { addStar } from "./endpoints/BacklogStarApi";
import { addProjectTeam, addTeam, deleteProjectTeam, deleteTeam, getListOfTeams, getProjectTeamList, getTeam, getTeamIcon, updateTeam, } from "./endpoints/BacklogTeamApi";
import { addRecentlyViewedIssue, addRecentlyViewedWiki, addUser, countUserReceivedStars, deleteUser, getListOfRecentlyViewedIssues, getListOfRecentlyViewedProjects, getListOfRecentlyViewedWikis, getOwnUser, getReceivedStarList, getUser, getUserList, getUserRecentUpdates, updateUser, } from "./endpoints/BacklogUserApi";
import { getUserIcon } from "./endpoints/BacklogUserApi";
import { addWatching, countWatching, deleteWatching, getWatching, getWatchingList, markWatchingAsRead, updateWatching, } from "./endpoints/BacklogWatchingApi";
import { addWebhook, deleteWebhook, getListOfWebhooks, getWebhook, updateWebhook, } from "./endpoints/BacklogWebhookApi";
import { addWikiPage, attachFileToWiki, countWikiPage, deleteWikiPage, getListOfSharedFilesOnWiki, getListOfWikiAttachments, getWikiPage, getWikiPageAttachment, getWikiPageHistory, getWikiPageList, getWikiPageStar, getWikiPageTagList, linkSharedFilesToWiki, removeLinkToSharedFileFromWiki, removeWikiAttachment, updateWikiPage, } from "./endpoints/BacklogWikiApi";
import { assert, loadBacklogMetadata } from "./utils/BacklogUtil";
export class BacklogApiClient {
    config;
    constructor(options) {
        assert(options);
        assert(options.config);
        this.config = options.config;
        loadBacklogMetadata();
    }
    getSpace(context) {
        return this.currying(getSpace)(context);
    }
    getRecentUpdates(params, context) {
        return this.currying(getRecentUpdates)(params, context);
    }
    getActivity(params, context) {
        return this.currying(getActivity)(params, context);
    }
    getSpaceLogo(context) {
        return this.currying(getSpaceLogo)(context);
    }
    getSpaceNotification(context) {
        return this.currying(getSpaceNotification)(context);
    }
    updateSpaceNotification(params, context) {
        return this.currying(updateSpaceNotification)(params, context);
    }
    getSpaceDiskUsage(context) {
        return this.currying(getSpaceDiskUsage)(context);
    }
    postAttachmentFile(params, context) {
        return this.currying(postAttachmentFile)(params, context);
    }
    getUserList(context) {
        return this.currying(getUserList)(context);
    }
    getUser(params, context) {
        return this.currying(getUser)(params, context);
    }
    addUser(params, context) {
        return this.currying(addUser)(params, context);
    }
    updateUser(params, context) {
        return this.currying(updateUser)(params, context);
    }
    deleteUser(params, context) {
        return this.currying(deleteUser)(params, context);
    }
    getOwnUser(context) {
        return this.currying(getOwnUser)(context);
    }
    getUserIcon(params, context) {
        return this.currying(getUserIcon)(params, context);
    }
    getUserRecentUpdates(params, context) {
        return this.currying(getUserRecentUpdates)(params, context);
    }
    getReceivedStarList(params, context) {
        return this.currying(getReceivedStarList)(params, context);
    }
    countUserReceivedStars(params, context) {
        return this.currying(countUserReceivedStars)(params, context);
    }
    getListOfRecentlyViewedIssues(params, context) {
        return this.currying(getListOfRecentlyViewedIssues)(params, context);
    }
    addRecentlyViewedIssue(params, context) {
        return this.currying(addRecentlyViewedIssue)(params, context);
    }
    getListOfRecentlyViewedProjects(params, context) {
        return this.currying(getListOfRecentlyViewedProjects)(params, context);
    }
    getListOfRecentlyViewedWikis(params, context) {
        return this.currying(getListOfRecentlyViewedWikis)(params, context);
    }
    addRecentlyViewedWiki(params, context) {
        return this.currying(addRecentlyViewedWiki)(params, context);
    }
    /** @deprecated */
    getListOfGroups(params, context) {
        return this.currying(getListOfGroups)(params, context);
    }
    /** @deprecated */
    addGroup(params, context) {
        return this.currying(addGroup)(params, context);
    }
    /** @deprecated */
    getGroup(params, context) {
        return this.currying(getGroup)(params, context);
    }
    /** @deprecated */
    updateGroup(params, context) {
        return this.currying(updateGroup)(params, context);
    }
    /** @deprecated */
    deleteGroup(params, context) {
        return this.currying(deleteGroup)(params, context);
    }
    /** @deprecated */
    getStatusList(params, context) {
        return this.currying(getStatusList)(params, context);
    }
    getStatusListOfProject(params, context) {
        return this.currying(getStatusListOfProject)(params, context);
    }
    getPriorityList(context) {
        return this.currying(getPriorityList)(context);
    }
    getResolutionList(context) {
        return this.currying(getResolutionList)(context);
    }
    getProjectList(params, context) {
        return this.currying(getProjectList)(params, context);
    }
    addProject(params, context) {
        return this.currying(addProject)(params, context);
    }
    getProject(params, context) {
        return this.currying(getProject)(params, context);
    }
    updateProject(params, context) {
        return this.currying(updateProject)(params, context);
    }
    deleteProject(params, context) {
        return this.currying(deleteProject)(params, context);
    }
    getProjectIcon(params, context) {
        return this.currying(getProjectIcon)(params, context);
    }
    getProjectRecentUpdates(params, context) {
        return this.currying(getProjectRecentUpdates)(params, context);
    }
    addProjectUser(params, context) {
        return this.currying(addProjectUser)(params, context);
    }
    getProjectUserList(params, context) {
        return this.currying(getProjectUserList)(params, context);
    }
    deleteProjectUser(params, context) {
        return this.currying(deleteProjectUser)(params, context);
    }
    addProjectAdministrator(params, context) {
        return this.currying(addProjectAdministrator)(params, context);
    }
    getListOfProjectAdministrators(params, context) {
        return this.currying(getListOfProjectAdministrators)(params, context);
    }
    deleteProjectAdministrator(params, context) {
        return this.currying(deleteProjectAdministrator)(params, context);
    }
    addStatus(params, context) {
        return this.currying(addStatus)(params, context);
    }
    updateStatus(params, context) {
        return this.currying(updateStatus)(params, context);
    }
    deleteStatus(params, context) {
        return this.currying(deleteStatus)(params, context);
    }
    updateOrderOfStatus(params, context) {
        return this.currying(updateOrderOfStatus)(params, context);
    }
    getIssueTypeList(params, context) {
        return this.currying(getIssueTypeList)(params, context);
    }
    addIssueType(params, context) {
        return this.currying(addIssueType)(params, context);
    }
    updateIssueType(params, context) {
        return this.currying(updateIssueType)(params, context);
    }
    deleteIssueType(params, context) {
        return this.currying(deleteIssueType)(params, context);
    }
    getCategoryList(params, context) {
        return this.currying(getCategoryList)(params, context);
    }
    addCategory(params, context) {
        return this.currying(addCategory)(params, context);
    }
    updateCategory(params, context) {
        return this.currying(updateCategory)(params, context);
    }
    deleteCategory(params, context) {
        return this.currying(deleteCategory)(params, context);
    }
    getVersionMilestoneList(params, context) {
        return this.currying(getVersionMilestoneList)(params, context);
    }
    addVersionMilestone(params, context) {
        return this.currying(addVersionMilestone)(params, context);
    }
    updateVersionMilestone(params, context) {
        return this.currying(updateVersionMilestone)(params, context);
    }
    deleteVersion(params, context) {
        return this.currying(deleteVersion)(params, context);
    }
    getCustomFieldList(params, context) {
        return this.currying(getCustomFieldList)(params, context);
    }
    addCustomField(params, context) {
        return this.currying(addCustomField)(params, context);
    }
    updateCustomField(params, context) {
        return this.currying(updateCustomField)(params, context);
    }
    deleteCustomField(params, context) {
        return this.currying(deleteCustomField)(params, context);
    }
    addListItemForListTypeCustomField(params, context) {
        return this.currying(addListItemForListTypeCustomField)(params, context);
    }
    updateListItemForListTypeCustomField(params, context) {
        return this.currying(updateListItemForListTypeCustomField)(params, context);
    }
    deleteListItemForListTypeCustomField(params, context) {
        return this.currying(deleteListItemForListTypeCustomField)(params, context);
    }
    getListOfSharedFiles(params, context) {
        return this.currying(getListOfSharedFiles)(params, context);
    }
    getFile(params, context) {
        return this.currying(getFile)(params, context);
    }
    getProjectDiskUsage(params, context) {
        return this.currying(getProjectDiskUsage)(params, context);
    }
    getListOfWebhooks(params, context) {
        return this.currying(getListOfWebhooks)(params, context);
    }
    addWebhook(params, context) {
        return this.currying(addWebhook)(params, context);
    }
    getWebhook(params, context) {
        return this.currying(getWebhook)(params, context);
    }
    updateWebhook(params, context) {
        return this.currying(updateWebhook)(params, context);
    }
    deleteWebhook(params, context) {
        return this.currying(deleteWebhook)(params, context);
    }
    getIssueList(params, context) {
        return this.currying(getIssueList)(params, context);
    }
    countIssue(params, context) {
        return this.currying(countIssue)(params, context);
    }
    addIssue(params, context) {
        return this.currying(addIssue)(params, context);
    }
    getIssue(params, context) {
        return this.currying(getIssue)(params, context);
    }
    updateIssue(params, context) {
        return this.currying(updateIssue)(params, context);
    }
    deleteIssue(params, context) {
        return this.currying(deleteIssue)(params, context);
    }
    getIssueCommentList(params, context) {
        return this.currying(getIssueCommentList)(params, context);
    }
    addIssueComment(params, context) {
        return this.currying(addIssueComment)(params, context);
    }
    countIssueComment(params, context) {
        return this.currying(countIssueComment)(params, context);
    }
    getIssueComment(params, context) {
        return this.currying(getIssueComment)(params, context);
    }
    deleteIssueComment(params, context) {
        return this.currying(deleteIssueComment)(params, context);
    }
    updateIssueComment(params, context) {
        return this.currying(updateIssueComment)(params, context);
    }
    getListOfIssueCommentNotifications(params, context) {
        return this.currying(getListOfIssueCommentNotifications)(params, context);
    }
    addIssuecommentNotification(params, context) {
        return this.currying(addIssuecommentNotification)(params, context);
    }
    getListOfIssueAttachments(params, context) {
        return this.currying(getListOfIssueAttachments)(params, context);
    }
    getIssueAttachment(params, context) {
        return this.currying(getIssueAttachment)(params, context);
    }
    deleteIssueAttachment(params, context) {
        return this.currying(deleteIssueAttachment)(params, context);
    }
    getIssueParticipantList(params, context) {
        return this.currying(getIssueParticipantList)(params, context);
    }
    getListOfIssueLinkedSharedFiles(params, context) {
        return this.currying(getListOfIssueLinkedSharedFiles)(params, context);
    }
    linkSharedFilesToIssue(params, context) {
        return this.currying(linkSharedFilesToIssue)(params, context);
    }
    removeLinkToSharedFileFromIssue(params, context) {
        return this.currying(removeLinkToSharedFileFromIssue)(params, context);
    }
    getWikiPageList(params, context) {
        return this.currying(getWikiPageList)(params, context);
    }
    countWikiPage(params, context) {
        return this.currying(countWikiPage)(params, context);
    }
    getWikiPageTagList(params, context) {
        return this.currying(getWikiPageTagList)(params, context);
    }
    addWikiPage(params, context) {
        return this.currying(addWikiPage)(params, context);
    }
    getWikiPage(params, context) {
        return this.currying(getWikiPage)(params, context);
    }
    updateWikiPage(params, context) {
        return this.currying(updateWikiPage)(params, context);
    }
    deleteWikiPage(params, context) {
        return this.currying(deleteWikiPage)(params, context);
    }
    getListOfWikiAttachments(params, context) {
        return this.currying(getListOfWikiAttachments)(params, context);
    }
    attachFileToWiki(params, context) {
        return this.currying(attachFileToWiki)(params, context);
    }
    getWikiPageAttachment(params, context) {
        return this.currying(getWikiPageAttachment)(params, context);
    }
    removeWikiAttachment(params, context) {
        return this.currying(removeWikiAttachment)(params, context);
    }
    getListOfSharedFilesOnWiki(params, context) {
        return this.currying(getListOfSharedFilesOnWiki)(params, context);
    }
    linkSharedFilesToWiki(params, context) {
        return this.currying(linkSharedFilesToWiki)(params, context);
    }
    removeLinkToSharedFileFromWiki(params, context) {
        return this.currying(removeLinkToSharedFileFromWiki)(params, context);
    }
    getWikiPageHistory(params, context) {
        return this.currying(getWikiPageHistory)(params, context);
    }
    getWikiPageStar(params, context) {
        return this.currying(getWikiPageStar)(params, context);
    }
    addStar(params, context) {
        return this.currying(addStar)(params, context);
    }
    getNotification(params, context) {
        return this.currying(getNotification)(params, context);
    }
    countNotification(params, context) {
        return this.currying(countNotification)(params, context);
    }
    resetUnreadNotificationCount(context) {
        return this.currying(resetUnreadNotificationCount)(context);
    }
    readNotification(params, context) {
        return this.currying(readNotification)(params, context);
    }
    getListOfGitRepositories(params, context) {
        return this.currying(getListOfGitRepositories)(params, context);
    }
    getGitRepository(params, context) {
        return this.currying(getGitRepository)(params, context);
    }
    getPullRequestList(params, context) {
        return this.currying(getPullRequestList)(params, context);
    }
    getNumberOfPullRequests(params, context) {
        return this.currying(getNumberOfPullRequests)(params, context);
    }
    addPullRequest(params, context) {
        return this.currying(addPullRequest)(params, context);
    }
    getPullRequest(params, context) {
        return this.currying(getPullRequest)(params, context);
    }
    updatePullRequest(params, context) {
        return this.currying(updatePullRequest)(params, context);
    }
    getPullRequestComment(params, context) {
        return this.currying(getPullRequestComment)(params, context);
    }
    addPullRequestComment(params, context) {
        return this.currying(addPullRequestComment)(params, context);
    }
    getNumberOfPullRequestComments(params, context) {
        return this.currying(getNumberOfPullRequestComments)(params, context);
    }
    updatePullRequestCommentInformation(params, context) {
        return this.currying(updatePullRequestCommentInformation)(params, context);
    }
    getListOfPullRequestAttachment(params, context) {
        return this.currying(getListOfPullRequestAttachment)(params, context);
    }
    downloadPullRequestAttachment(params, context) {
        return this.currying(downloadPullRequestAttachment)(params, context);
    }
    deletePullRequestAttachments(params, context) {
        return this.currying(deletePullRequestAttachments)(params, context);
    }
    getWatchingList(params, context) {
        return this.currying(getWatchingList)(params, context);
    }
    countWatching(params, context) {
        return this.currying(countWatching)(params, context);
    }
    getWatching(params, context) {
        return this.currying(getWatching)(params, context);
    }
    addWatching(params, context) {
        return this.currying(addWatching)(params, context);
    }
    updateWatching(params, context) {
        return this.currying(updateWatching)(params, context);
    }
    deleteWatching(params, context) {
        return this.currying(deleteWatching)(params, context);
    }
    markWatchingAsRead(params, context) {
        return this.currying(markWatchingAsRead)(params, context);
    }
    /** @deprecated */
    getProjectGroupList(params, context) {
        return this.currying(getProjectGroupList)(params, context);
    }
    /** @deprecated */
    addProjectGroup(params, context) {
        return this.currying(addProjectGroup)(params, context);
    }
    /** @deprecated */
    deleteProjectGroup(params, context) {
        return this.currying(deleteProjectGroup)(params, context);
    }
    /** @deprecated */
    getGroupIcon(params, context) {
        return this.currying(getGroupIcon)(params, context);
    }
    getLicence(context) {
        return this.currying(getLicence)(context);
    }
    getListOfTeams(params, context) {
        return this.currying(getListOfTeams)(params, context);
    }
    addTeam(params, context) {
        return this.currying(addTeam)(params, context);
    }
    getTeam(params, context) {
        return this.currying(getTeam)(params, context);
    }
    updateTeam(params, context) {
        return this.currying(updateTeam)(params, context);
    }
    deleteTeam(params, context) {
        return this.currying(deleteTeam)(params, context);
    }
    getTeamIcon(params, context) {
        return this.currying(getTeamIcon)(params, context);
    }
    getProjectTeamList(params, context) {
        return this.currying(getProjectTeamList)(params, context);
    }
    addProjectTeam(params, context) {
        return this.currying(addProjectTeam)(params, context);
    }
    deleteProjectTeam(params, context) {
        return this.currying(deleteProjectTeam)(params, context);
    }
    getRateLimit(context) {
        return this.currying(getRateLimit)(context);
    }
    currying(func) {
        return (...args) => func(this.config, ...args);
    }
}
//# sourceMappingURL=BacklogApiClient.js.map