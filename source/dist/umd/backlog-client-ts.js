(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["BacklogClientTs"] = factory();
	else
		root["BacklogClientTs"] = factory();
})(self, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/BacklogApiClient.ts":
/*!*********************************!*\
  !*** ./src/BacklogApiClient.ts ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiClient: () => (/* binding */ BacklogApiClient)
/* harmony export */ });
/* harmony import */ var _endpoints_BacklogActivityApi__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./endpoints/BacklogActivityApi */ "./src/endpoints/BacklogActivityApi.ts");
/* harmony import */ var _endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./endpoints/BacklogGroupApi */ "./src/endpoints/BacklogGroupApi.ts");
/* harmony import */ var _endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./endpoints/BacklogIssueApi */ "./src/endpoints/BacklogIssueApi.ts");
/* harmony import */ var _endpoints_BacklogLicenseApi__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./endpoints/BacklogLicenseApi */ "./src/endpoints/BacklogLicenseApi.ts");
/* harmony import */ var _endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./endpoints/BacklogNotificationApi */ "./src/endpoints/BacklogNotificationApi.ts");
/* harmony import */ var _endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./endpoints/BacklogProjectApi */ "./src/endpoints/BacklogProjectApi.ts");
/* harmony import */ var _endpoints_BacklogRateLimitApi__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./endpoints/BacklogRateLimitApi */ "./src/endpoints/BacklogRateLimitApi.ts");
/* harmony import */ var _endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./endpoints/BacklogRepositoryApi */ "./src/endpoints/BacklogRepositoryApi.ts");
/* harmony import */ var _endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./endpoints/BacklogSpaceApi */ "./src/endpoints/BacklogSpaceApi.ts");
/* harmony import */ var _endpoints_BacklogStarApi__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./endpoints/BacklogStarApi */ "./src/endpoints/BacklogStarApi.ts");
/* harmony import */ var _endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./endpoints/BacklogTeamApi */ "./src/endpoints/BacklogTeamApi.ts");
/* harmony import */ var _endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./endpoints/BacklogUserApi */ "./src/endpoints/BacklogUserApi.ts");
/* harmony import */ var _endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./endpoints/BacklogWatchingApi */ "./src/endpoints/BacklogWatchingApi.ts");
/* harmony import */ var _endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./endpoints/BacklogWebhookApi */ "./src/endpoints/BacklogWebhookApi.ts");
/* harmony import */ var _endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./endpoints/BacklogWikiApi */ "./src/endpoints/BacklogWikiApi.ts");

















class BacklogApiClient {
    constructor(options) {
        this.config = options.config;
    }
    getSpace(context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_0__.getSpace)(context);
    }
    getRecentUpdates(params, context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_0__.getRecentUpdates)(params, context);
    }
    getActivity(params, context) {
        return this.currying(_endpoints_BacklogActivityApi__WEBPACK_IMPORTED_MODULE_1__.getActivity)(params, context);
    }
    getSpaceLogo(context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_0__.getSpaceLogo)(context);
    }
    getSpaceNotification(context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_0__.getSpaceNotification)(context);
    }
    updateSpaceNotification(params, context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_0__.updateSpaceNotification)(params, context);
    }
    getSpaceDiskUsage(context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_0__.getSpaceDiskUsage)(context);
    }
    postAttachmentFile(params, context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_0__.postAttachmentFile)(params, context);
    }
    getUserList(context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getUserList)(context);
    }
    getUser(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getUser)(params, context);
    }
    addUser(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.addUser)(params, context);
    }
    updateUser(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.updateUser)(params, context);
    }
    deleteUser(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.deleteUser)(params, context);
    }
    getOwnUser(context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getOwnUser)(context);
    }
    getUserIcon(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getUserIcon)(params, context);
    }
    getUserRecentUpdates(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getUserRecentUpdates)(params, context);
    }
    getReceivedStarList(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getReceivedStarList)(params, context);
    }
    countUserReceivedStars(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.countUserReceivedStars)(params, context);
    }
    getListOfRecentlyViewedIssues(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getListOfRecentlyViewedIssues)(params, context);
    }
    addRecentlyViewedIssue(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.addRecentlyViewedIssue)(params, context);
    }
    getListOfRecentlyViewedProjects(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getListOfRecentlyViewedProjects)(params, context);
    }
    getListOfRecentlyViewedWikis(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.getListOfRecentlyViewedWikis)(params, context);
    }
    addRecentlyViewedWiki(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_2__.addRecentlyViewedWiki)(params, context);
    }
    /** @deprecated */
    getListOfGroups(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.getListOfGroups)(params, context);
    }
    /** @deprecated */
    addGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.addGroup)(params, context);
    }
    /** @deprecated */
    getGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.getGroup)(params, context);
    }
    /** @deprecated */
    updateGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.updateGroup)(params, context);
    }
    /** @deprecated */
    deleteGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.deleteGroup)(params, context);
    }
    /** @deprecated */
    getStatusList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getStatusList)(params, context);
    }
    getStatusListOfProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getStatusListOfProject)(params, context);
    }
    getPriorityList(context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getPriorityList)(context);
    }
    getResolutionList(context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getResolutionList)(context);
    }
    getProjectList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getProjectList)(params, context);
    }
    addProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addProject)(params, context);
    }
    getProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getProject)(params, context);
    }
    updateProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.updateProject)(params, context);
    }
    deleteProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteProject)(params, context);
    }
    getProjectIcon(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getProjectIcon)(params, context);
    }
    getProjectRecentUpdates(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getProjectRecentUpdates)(params, context);
    }
    addProjectUser(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addProjectUser)(params, context);
    }
    getProjectUserList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getProjectUserList)(params, context);
    }
    deleteProjectUser(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteProjectUser)(params, context);
    }
    addProjectAdministrator(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addProjectAdministrator)(params, context);
    }
    getListOfProjectAdministrators(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getListOfProjectAdministrators)(params, context);
    }
    deleteProjectAdministrator(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteProjectAdministrator)(params, context);
    }
    addStatus(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addStatus)(params, context);
    }
    updateStatus(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.updateStatus)(params, context);
    }
    deleteStatus(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteStatus)(params, context);
    }
    updateOrderOfStatus(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.updateOrderOfStatus)(params, context);
    }
    getIssueTypeList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getIssueTypeList)(params, context);
    }
    addIssueType(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addIssueType)(params, context);
    }
    updateIssueType(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.updateIssueType)(params, context);
    }
    deleteIssueType(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteIssueType)(params, context);
    }
    getCategoryList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getCategoryList)(params, context);
    }
    addCategory(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addCategory)(params, context);
    }
    updateCategory(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.updateCategory)(params, context);
    }
    deleteCategory(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteCategory)(params, context);
    }
    getVersionMilestoneList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getVersionMilestoneList)(params, context);
    }
    addVersionMilestone(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addVersionMilestone)(params, context);
    }
    updateVersionMilestone(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.updateVersionMilestone)(params, context);
    }
    deleteVersion(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteVersion)(params, context);
    }
    getCustomFieldList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getCustomFieldList)(params, context);
    }
    addCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addCustomField)(params, context);
    }
    updateCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.updateCustomField)(params, context);
    }
    deleteCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteCustomField)(params, context);
    }
    addListItemForListTypeCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.addListItemForListTypeCustomField)(params, context);
    }
    updateListItemForListTypeCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.updateListItemForListTypeCustomField)(params, context);
    }
    deleteListItemForListTypeCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.deleteListItemForListTypeCustomField)(params, context);
    }
    getListOfSharedFiles(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getListOfSharedFiles)(params, context);
    }
    getFile(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getFile)(params, context);
    }
    getProjectDiskUsage(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_4__.getProjectDiskUsage)(params, context);
    }
    getListOfWebhooks(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_5__.getListOfWebhooks)(params, context);
    }
    addWebhook(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_5__.addWebhook)(params, context);
    }
    getWebhook(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_5__.getWebhook)(params, context);
    }
    updateWebhook(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_5__.updateWebhook)(params, context);
    }
    deleteWebhook(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_5__.deleteWebhook)(params, context);
    }
    getIssueList(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getIssueList)(params, context);
    }
    countIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.countIssue)(params, context);
    }
    addIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.addIssue)(params, context);
    }
    getIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getIssue)(params, context);
    }
    updateIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.updateIssue)(params, context);
    }
    deleteIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.deleteIssue)(params, context);
    }
    getIssueCommentList(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getIssueCommentList)(params, context);
    }
    addIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.addIssueComment)(params, context);
    }
    countIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.countIssueComment)(params, context);
    }
    getIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getIssueComment)(params, context);
    }
    deleteIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.deleteIssueComment)(params, context);
    }
    updateIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.updateIssueComment)(params, context);
    }
    getListOfIssueCommentNotifications(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getListOfIssueCommentNotifications)(params, context);
    }
    addIssuecommentNotification(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.addIssuecommentNotification)(params, context);
    }
    getListOfIssueAttachments(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getListOfIssueAttachments)(params, context);
    }
    getIssueAttachment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getIssueAttachment)(params, context);
    }
    deleteIssueAttachment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.deleteIssueAttachment)(params, context);
    }
    getIssueParticipantList(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getIssueParticipantList)(params, context);
    }
    getListOfIssueLinkedSharedFiles(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.getListOfIssueLinkedSharedFiles)(params, context);
    }
    linkSharedFilesToIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.linkSharedFilesToIssue)(params, context);
    }
    removeLinkToSharedFileFromIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_6__.removeLinkToSharedFileFromIssue)(params, context);
    }
    getWikiPageList(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.getWikiPageList)(params, context);
    }
    countWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.countWikiPage)(params, context);
    }
    getWikiPageTagList(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.getWikiPageTagList)(params, context);
    }
    addWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.addWikiPage)(params, context);
    }
    getWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.getWikiPage)(params, context);
    }
    updateWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.updateWikiPage)(params, context);
    }
    deleteWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.deleteWikiPage)(params, context);
    }
    getListOfWikiAttachments(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.getListOfWikiAttachments)(params, context);
    }
    attachFileToWiki(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.attachFileToWiki)(params, context);
    }
    getWikiPageAttachment(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.getWikiPageAttachment)(params, context);
    }
    removeWikiAttachment(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.removeWikiAttachment)(params, context);
    }
    getListOfSharedFilesOnWiki(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.getListOfSharedFilesOnWiki)(params, context);
    }
    linkSharedFilesToWiki(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.linkSharedFilesToWiki)(params, context);
    }
    removeLinkToSharedFileFromWiki(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.removeLinkToSharedFileFromWiki)(params, context);
    }
    getWikiPageHistory(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.getWikiPageHistory)(params, context);
    }
    getWikiPageStar(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_7__.getWikiPageStar)(params, context);
    }
    addStar(params, context) {
        return this.currying(_endpoints_BacklogStarApi__WEBPACK_IMPORTED_MODULE_8__.addStar)(params, context);
    }
    getNotification(params, context) {
        return this.currying(_endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_9__.getNotification)(params, context);
    }
    countNotification(params, context) {
        return this.currying(_endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_9__.countNotification)(params, context);
    }
    resetUnreadNotificationCount(context) {
        return this.currying(_endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_9__.resetUnreadNotificationCount)(context);
    }
    readNotification(params, context) {
        return this.currying(_endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_9__.readNotification)(params, context);
    }
    getListOfGitRepositories(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.getListOfGitRepositories)(params, context);
    }
    getGitRepository(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.getGitRepository)(params, context);
    }
    getPullRequestList(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.getPullRequestList)(params, context);
    }
    getNumberOfPullRequests(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.getNumberOfPullRequests)(params, context);
    }
    addPullRequest(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.addPullRequest)(params, context);
    }
    getPullRequest(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.getPullRequest)(params, context);
    }
    updatePullRequest(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.updatePullRequest)(params, context);
    }
    getPullRequestComment(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.getPullRequestComment)(params, context);
    }
    addPullRequestComment(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.addPullRequestComment)(params, context);
    }
    getNumberOfPullRequestComments(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.getNumberOfPullRequestComments)(params, context);
    }
    updatePullRequestCommentInformation(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.updatePullRequestCommentInformation)(params, context);
    }
    getListOfPullRequestAttachment(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.getListOfPullRequestAttachment)(params, context);
    }
    downloadPullRequestAttachment(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.downloadPullRequestAttachment)(params, context);
    }
    deletePullRequestAttachments(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_10__.deletePullRequestAttachments)(params, context);
    }
    getWatchingList(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.getWatchingList)(params, context);
    }
    countWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.countWatching)(params, context);
    }
    getWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.getWatching)(params, context);
    }
    addWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.addWatching)(params, context);
    }
    updateWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.updateWatching)(params, context);
    }
    deleteWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.deleteWatching)(params, context);
    }
    markWatchingAsRead(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.markWatchingAsRead)(params, context);
    }
    /** @deprecated */
    getProjectGroupList(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.getProjectGroupList)(params, context);
    }
    /** @deprecated */
    addProjectGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.addProjectGroup)(params, context);
    }
    /** @deprecated */
    deleteProjectGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.deleteProjectGroup)(params, context);
    }
    /** @deprecated */
    getGroupIcon(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_3__.getGroupIcon)(params, context);
    }
    getLicence(context) {
        return this.currying(_endpoints_BacklogLicenseApi__WEBPACK_IMPORTED_MODULE_12__.getLicence)(context);
    }
    getListOfTeams(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.getListOfTeams)(params, context);
    }
    addTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.addTeam)(params, context);
    }
    getTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.getTeam)(params, context);
    }
    updateTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.updateTeam)(params, context);
    }
    deleteTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.deleteTeam)(params, context);
    }
    getTeamIcon(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.getTeamIcon)(params, context);
    }
    getProjectTeamList(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.getProjectTeamList)(params, context);
    }
    addProjectTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.addProjectTeam)(params, context);
    }
    deleteProjectTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_13__.deleteProjectTeam)(params, context);
    }
    getRateLimit(context) {
        return this.currying(_endpoints_BacklogRateLimitApi__WEBPACK_IMPORTED_MODULE_14__.getRateLimit)(context);
    }
    currying(func) {
        return (...args) => func(this.config, ...args);
    }
}


/***/ }),

/***/ "./src/BacklogConfig.ts":
/*!******************************!*\
  !*** ./src/BacklogConfig.ts ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogConfig: () => (/* binding */ BacklogConfig)
/* harmony export */ });
class BacklogConfig {
    constructor(options) {
        this.options = options;
    }
    getBaseUrl() {
        if (this.options.host instanceof URL) {
            return this.options.host;
        }
        return new URL(`https://${this.options.host}`);
    }
    getApiKey() {
        return "apiKey" in this.options ? this.options.apiKey : undefined;
    }
    getAccessToken() {
        return "accessToken" in this.options ? this.options.accessToken : undefined;
    }
    getDefaultRequestOptions() {
        return this.options.defaultRequestOptions;
    }
}


/***/ }),

/***/ "./src/api/BacklogApiEndpoint.ts":
/*!***************************************!*\
  !*** ./src/api/BacklogApiEndpoint.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   requestApiDelete: () => (/* binding */ requestApiDelete),
/* harmony export */   requestApiGet: () => (/* binding */ requestApiGet),
/* harmony export */   requestApiGetFile: () => (/* binding */ requestApiGetFile),
/* harmony export */   requestApiPatch: () => (/* binding */ requestApiPatch),
/* harmony export */   requestApiPost: () => (/* binding */ requestApiPost),
/* harmony export */   requestApiPostData: () => (/* binding */ requestApiPostData),
/* harmony export */   requestApiPostNoContent: () => (/* binding */ requestApiPostNoContent),
/* harmony export */   requestApiPut: () => (/* binding */ requestApiPut)
/* harmony export */ });
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");

function v2path(path) {
    return (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.joinUrlPath)("/api/v2/", path);
}
function replaceUrlPath(options, exclude) {
    const path = options.path;
    const params = options.params;
    return path.replace(/:[a-z0-9_]+/gi, (matched) => {
        const key = matched.slice(1); // Remove the ':' prefix
        if (params) {
            if (key in params) {
                const val = (params[key] || "").toString();
                exclude.push(String(key));
                return encodeURIComponent(val);
            }
        }
        throw new Error(`Param ${String(key)} not found: ${path}`);
    });
}
function createApiPath(options, exclude) {
    const path = options.params ? replaceUrlPath(options, exclude) : options.path;
    const api_path = v2path(path);
    return api_path;
}
function createApiParam(options, exclude) {
    const param = options.params
        ? (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.createURLSearchParams)(options.params, exclude)
        : undefined;
    return param;
}
function requestApiGet(options) {
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.get(api_path, param, options.context);
}
function requestApiGetFile(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.path);
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    return request.getFile(createApiPath(options, []), options.context);
}
function requestApiPost(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.path);
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.post(api_path, undefined, param, options.context);
}
function requestApiPostData(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.path);
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const api_path = createApiPath({
        path: options.path,
    }, []);
    return request.post(api_path, undefined, options.params, options.context);
}
function requestApiPostNoContent(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.path);
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.postNoContent(api_path, undefined, param, options.context);
}
function requestApiPut(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.path);
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.put(api_path, undefined, param, options.context);
}
function requestApiPatch(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.path);
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.patch(api_path, undefined, param, options.context);
}
function requestApiDelete(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.path);
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.delete(api_path, undefined, param, options.context);
}


/***/ }),

/***/ "./src/api/BacklogAuthRequestResolver.ts":
/*!***********************************************!*\
  !*** ./src/api/BacklogAuthRequestResolver.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogAuthRequestResolver: () => (/* binding */ BacklogAuthRequestResolver)
/* harmony export */ });
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");

class BacklogAuthRequestResolver {
    constructor(options) {
        this.options = options;
    }
    resolve(options) {
        const args = options;
        const q = args.query || new URLSearchParams();
        const api_key = this.options.config.getApiKey();
        if (api_key) {
            q.append("apiKey", api_key);
        }
        const token = this.options.config.getAccessToken();
        if (token) {
            args.options.headers.append("Authorization", `Bearer ${token}`);
        }
        return {
            url: this.createUrl(args.path, q),
            options: args.options,
        };
    }
    createUrl(path, query) {
        const url = new URL(this.options.config.getBaseUrl().toString());
        url.pathname = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.joinUrlPath)(url.pathname, path);
        if (query) {
            query.forEach((value, key) => {
                url.searchParams.append(key, value);
            });
        }
        return url;
    }
}


/***/ }),

/***/ "./src/api/BacklogHttpResponse.ts":
/*!****************************************!*\
  !*** ./src/api/BacklogHttpResponse.ts ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogHttpResponse: () => (/* binding */ BacklogHttpResponse)
/* harmony export */ });
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");

class BacklogHttpResponse {
    constructor(option) {
        this.option = option;
        this.ok = option.response.ok;
        this.headers = option.response.headers;
    }
    getStatus() {
        return this.option.response.status;
    }
    getHeader(name) {
        return this.option.response.headers.get(name) || "";
    }
    getWWWAuthenticate() {
        return (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.parseHttpWWWAuthenticate)(this.getHeader("www-authenticate"));
    }
    getContentType() {
        return (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.parseHttpContentType)(this.getHeader("content-type"));
    }
    getRateLimitLimit() {
        return Number.parseInt(this.getHeader("x-ratelimit-limit"), 10);
    }
    getRateLimitRemaining() {
        return Number.parseInt(this.getHeader("x-ratelimit-remaining"), 10);
    }
    getRateLimitReset() {
        return Number.parseInt(this.getHeader("x-ratelimit-reset"), 10);
    }
    text() {
        return this.option.response.text();
    }
    json() {
        return this.option.response.json();
    }
    blob() {
        return this.option.response.blob();
    }
    arrayBuffer() {
        return this.option.response.arrayBuffer();
    }
}


/***/ }),

/***/ "./src/api/BacklogRequest.ts":
/*!***********************************!*\
  !*** ./src/api/BacklogRequest.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogRequest: () => (/* binding */ BacklogRequest)
/* harmony export */ });
/* harmony import */ var _errors_BacklogApiAbortError__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../errors/BacklogApiAbortError */ "./src/errors/BacklogApiAbortError.ts");
/* harmony import */ var _errors_BacklogApiAuthenticationError__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../errors/BacklogApiAuthenticationError */ "./src/errors/BacklogApiAuthenticationError.ts");
/* harmony import */ var _errors_BacklogApiAuthenticationInvalidTokenError__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../errors/BacklogApiAuthenticationInvalidTokenError */ "./src/errors/BacklogApiAuthenticationInvalidTokenError.ts");
/* harmony import */ var _errors_BacklogApiAuthenticationTokenExpiredError__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../errors/BacklogApiAuthenticationTokenExpiredError */ "./src/errors/BacklogApiAuthenticationTokenExpiredError.ts");
/* harmony import */ var _errors_BacklogApiError__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../errors/BacklogApiError */ "./src/errors/BacklogApiError.ts");
/* harmony import */ var _errors_BacklogApiTooManyRequestsError__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../errors/BacklogApiTooManyRequestsError */ "./src/errors/BacklogApiTooManyRequestsError.ts");
/* harmony import */ var _errors_BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../errors/BacklogApiUnexpectedError */ "./src/errors/BacklogApiUnexpectedError.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");
/* harmony import */ var _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BacklogResponse */ "./src/api/BacklogResponse.ts");
/* harmony import */ var _BacklogResponseFile__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BacklogResponseFile */ "./src/api/BacklogResponseFile.ts");
/* harmony import */ var _BacklogResponseNoContent__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BacklogResponseNoContent */ "./src/api/BacklogResponseNoContent.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};











class BacklogRequest {
    constructor(options) {
        var _a, _b;
        this.options = options;
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(this.options);
        this.request_resolver =
            (_a = this.options.request_resolver) !== null && _a !== void 0 ? _a : (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequestResolver", {
                config: this.options.config,
            });
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(this.request_resolver);
        this.fetcher =
            (_b = this.options.fetcher) !== null && _b !== void 0 ? _b : (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogHttpFetcher");
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(this.fetcher);
    }
    get(path, query, context) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options } = yield this.request({
                method: "GET",
                path,
                query,
                context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse({
                request: { url, options },
                response,
                data: t,
            });
        });
    }
    convertJson(res) {
        return __awaiter(this, void 0, void 0, function* () {
            const content_type = res.getContentType();
            if (content_type.mediaType !== "application/json") {
                throw new _errors_BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_2__.BacklogApiUnexpectedError({ response: res });
            }
            return (yield res.json());
        });
    }
    getFile(path, context) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options } = yield this.request({
                method: "GET",
                path,
                context,
            });
            const f = new _BacklogResponseFile__WEBPACK_IMPORTED_MODULE_3__.BacklogResponseFile({
                response: response,
            });
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse({
                request: { url, options },
                response,
                data: f,
            });
        });
    }
    post(path, query, body, context) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options } = yield this.request({
                method: "POST",
                path,
                query,
                body,
                context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse({
                request: { url, options },
                response,
                data: t,
            });
        });
    }
    postNoContent(path, query, body, context) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options } = yield this.request({
                method: "POST",
                path,
                query,
                body,
                context,
            });
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse({
                request: { url, options },
                response,
                data: new _BacklogResponseNoContent__WEBPACK_IMPORTED_MODULE_4__.BacklogResponseNoContent({ response }),
            });
        });
    }
    put(path, query, body, context) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options } = yield this.request({
                method: "PUT",
                path,
                query,
                body,
                context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse({
                request: { url, options },
                response,
                data: t,
            });
        });
    }
    patch(path, query, body, context) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options } = yield this.request({
                method: "PATCH",
                path,
                query,
                body,
                context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse({
                request: { url, options },
                response,
                data: t,
            });
        });
    }
    delete(path, query, body, context) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options } = yield this.request({
                method: "DELETE",
                path,
                query,
                body,
                context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse({
                request: { url, options },
                response,
                data: t,
            });
        });
    }
    request(args) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c;
            const context_request_option = (_b = (_a = args === null || args === void 0 ? void 0 : args.context) === null || _a === void 0 ? void 0 : _a.requestOptions) !== null && _b !== void 0 ? _b : {};
            const base_options = Object.assign(Object.assign(Object.assign(Object.assign({}, ((_c = this.options.config.getDefaultRequestOptions()) !== null && _c !== void 0 ? _c : {})), context_request_option), {
                method: args.method,
                body: args.body,
            }), {
                headers: this.createHeader(context_request_option.headers),
            });
            const { url, options } = this.request_resolver.resolve({
                path: args.path,
                options: base_options,
                query: args.query,
                body: args.body,
            });
            try {
                const response = yield this.requestFetch(url, options);
                return { response, url, options };
            }
            catch (e) {
                this.throwError(e, url, options);
            }
        });
    }
    createHeader(context_request_option_headers) {
        var _a;
        if (context_request_option_headers) {
            return (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.cloneHeader)(context_request_option_headers);
        }
        const default_request_options = (_a = this.options.config.getDefaultRequestOptions()) !== null && _a !== void 0 ? _a : {};
        if (default_request_options.headers) {
            return (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.cloneHeader)(default_request_options.headers);
        }
        return new Headers();
    }
    requestFetch(url, options) {
        return __awaiter(this, void 0, void 0, function* () {
            const fetch_response = this.fetch(url, options);
            const response = yield fetch_response;
            yield this.checkStatus(response);
            return response;
        });
    }
    fetch(url, options) {
        return __awaiter(this, void 0, void 0, function* () {
            const res = this.fetcher.fetch(url, options);
            return res;
        });
    }
    checkStatus(res) {
        return __awaiter(this, void 0, void 0, function* () {
            if (res.ok) {
                return;
            }
            const content_type = res.getContentType();
            if (content_type.mediaType !== "application/json") {
                throw new _errors_BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_2__.BacklogApiUnexpectedError({ response: res });
            }
            const data = yield res.json();
            if (!(data instanceof Object)) {
                throw new _errors_BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_2__.BacklogApiUnexpectedError({ response: res });
            }
            if (!("errors" in data)) {
                throw new _errors_BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_2__.BacklogApiUnexpectedError({ response: res });
            }
            if (!Array.isArray(data.errors)) {
                throw new _errors_BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_2__.BacklogApiUnexpectedError({ response: res });
            }
            if (data.errors.length < 1) {
                throw new _errors_BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_2__.BacklogApiUnexpectedError({ response: res });
            }
            const error_list = data.errors;
            if (res.getStatus() === 401) {
                this.throwAuthenticationError(res, error_list);
            }
            if (res.getStatus() === 429) {
                throw new _errors_BacklogApiTooManyRequestsError__WEBPACK_IMPORTED_MODULE_5__.BacklogApiTooManyRequestsError({
                    response: res,
                    error_details: error_list,
                });
            }
            throw new _errors_BacklogApiError__WEBPACK_IMPORTED_MODULE_6__.BacklogApiError({
                response: res,
                error_details: error_list,
            });
        });
    }
    throwError(error, url, options) {
        if (!(error instanceof Error)) {
            throw error;
        }
        if (options.signal) {
            if (error === options.signal.reason) {
                throw new _errors_BacklogApiAbortError__WEBPACK_IMPORTED_MODULE_7__.BacklogApiAbortError({ url, options });
            }
        }
        throw error;
    }
    throwAuthenticationError(res, error_list) {
        var _a;
        const { scheme, params } = res.getWWWAuthenticate();
        if (scheme.toLocaleLowerCase() === "bearer" &&
            ((_a = params.get("error")) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase()) === "invalid_token") {
            const error_description = (params.get("error_description") || "").toLocaleLowerCase();
            if (error_description.includes("expired")) {
                throw new _errors_BacklogApiAuthenticationTokenExpiredError__WEBPACK_IMPORTED_MODULE_8__.BacklogApiAuthenticationTokenExpiredError({
                    response: res,
                    error_details: error_list,
                });
            }
            if (error_description.includes("invalid")) {
                throw new _errors_BacklogApiAuthenticationInvalidTokenError__WEBPACK_IMPORTED_MODULE_9__.BacklogApiAuthenticationInvalidTokenError({
                    response: res,
                    error_details: error_list,
                });
            }
        }
        throw new _errors_BacklogApiAuthenticationError__WEBPACK_IMPORTED_MODULE_10__.BacklogApiAuthenticationError({
            response: res,
            error_details: error_list,
        });
    }
}


/***/ }),

/***/ "./src/api/BacklogResponse.ts":
/*!************************************!*\
  !*** ./src/api/BacklogResponse.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogResponse: () => (/* binding */ BacklogResponse)
/* harmony export */ });
class BacklogResponse {
    constructor(options) {
        this.options = options;
    }
    data() {
        return this.options.data;
    }
    getResponse() {
        return this.options.response;
    }
}


/***/ }),

/***/ "./src/api/BacklogResponseFile.ts":
/*!****************************************!*\
  !*** ./src/api/BacklogResponseFile.ts ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogResponseFile: () => (/* binding */ BacklogResponseFile)
/* harmony export */ });
class BacklogResponseFile {
    constructor(options) {
        this.options = options;
    }
    text() {
        return this.options.response.text();
    }
    json() {
        return this.options.response.json();
    }
    blob() {
        return this.options.response.blob();
    }
    arrayBuffer() {
        return this.options.response.arrayBuffer();
    }
}


/***/ }),

/***/ "./src/api/BacklogResponseNoContent.ts":
/*!*********************************************!*\
  !*** ./src/api/BacklogResponseNoContent.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogResponseNoContent: () => (/* binding */ BacklogResponseNoContent)
/* harmony export */ });
class BacklogResponseNoContent {
    constructor(options) {
        this.options = options;
    }
    getStatus() {
        return this.options.response.getStatus();
    }
}


/***/ }),

/***/ "./src/contracts/api/index.ts":
/*!************************************!*\
  !*** ./src/contracts/api/index.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);











/***/ }),

/***/ "./src/contracts/index.ts":
/*!********************************!*\
  !*** ./src/contracts/index.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   api: () => (/* reexport module object */ _api__WEBPACK_IMPORTED_MODULE_0__),
/* harmony export */   utils: () => (/* reexport module object */ _utils__WEBPACK_IMPORTED_MODULE_1__)
/* harmony export */ });
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ "./src/contracts/api/index.ts");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils */ "./src/contracts/utils/index.ts");





/***/ }),

/***/ "./src/contracts/utils/index.ts":
/*!**************************************!*\
  !*** ./src/contracts/utils/index.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);



/***/ }),

/***/ "./src/endpoints/BacklogActivityApi.ts":
/*!*********************************************!*\
  !*** ./src/endpoints/BacklogActivityApi.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getActivity: () => (/* binding */ getActivity)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get Recent Updates 最近の更新の取得
 *
 * Returns recent updates in your space.
 */
function getActivity(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "activities/:activityId",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogGroupApi.ts":
/*!******************************************!*\
  !*** ./src/endpoints/BacklogGroupApi.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addGroup: () => (/* binding */ addGroup),
/* harmony export */   addProjectGroup: () => (/* binding */ addProjectGroup),
/* harmony export */   deleteGroup: () => (/* binding */ deleteGroup),
/* harmony export */   deleteProjectGroup: () => (/* binding */ deleteProjectGroup),
/* harmony export */   getGroup: () => (/* binding */ getGroup),
/* harmony export */   getGroupIcon: () => (/* binding */ getGroupIcon),
/* harmony export */   getListOfGroups: () => (/* binding */ getListOfGroups),
/* harmony export */   getProjectGroupList: () => (/* binding */ getProjectGroupList),
/* harmony export */   updateGroup: () => (/* binding */ updateGroup)
/* harmony export */ });
/**
 * Get List of Groups グループ一覧の取得
 *
 * Returns list of groups.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get List of Teams.
 */
function getListOfGroups(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Add Group グループの追加
 *
 * Adds new group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Add Team.
 */
function addGroup(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Get Group グループ情報の取得
 *
 * Returns information about group.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Team.
 */
function getGroup(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Update Group グループ情報の更新
 *
 * Updates information about group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Update Team.
 */
function updateGroup(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Delete Group グループの削除
 *
 * Deletes group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Delete Team.
 */
function deleteGroup(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Get Project Group List プロジェクトグループ一覧の取得
 *
 * Returns list of project groups.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Project Team List.
 */
function getProjectGroupList(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Add Project Group プロジェクトグループの追加
 *
 * Add group to project.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Add Project Team.
 */
function addProjectGroup(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Delete Project Group プロジェクトグループの削除
 *
 * Removes a group from the project.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Delete Project Team.
 */
function deleteProjectGroup(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Get Group Icon グループアイコンの取得
 *
 * Downloads group icon.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Team Icon.
 */
function getGroupIcon(config, params, context) {
    throw new Error("Method not implemented.");
}


/***/ }),

/***/ "./src/endpoints/BacklogIssueApi.ts":
/*!******************************************!*\
  !*** ./src/endpoints/BacklogIssueApi.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addIssue: () => (/* binding */ addIssue),
/* harmony export */   addIssueComment: () => (/* binding */ addIssueComment),
/* harmony export */   addIssuecommentNotification: () => (/* binding */ addIssuecommentNotification),
/* harmony export */   countIssue: () => (/* binding */ countIssue),
/* harmony export */   countIssueComment: () => (/* binding */ countIssueComment),
/* harmony export */   deleteIssue: () => (/* binding */ deleteIssue),
/* harmony export */   deleteIssueAttachment: () => (/* binding */ deleteIssueAttachment),
/* harmony export */   deleteIssueComment: () => (/* binding */ deleteIssueComment),
/* harmony export */   getIssue: () => (/* binding */ getIssue),
/* harmony export */   getIssueAttachment: () => (/* binding */ getIssueAttachment),
/* harmony export */   getIssueComment: () => (/* binding */ getIssueComment),
/* harmony export */   getIssueCommentList: () => (/* binding */ getIssueCommentList),
/* harmony export */   getIssueList: () => (/* binding */ getIssueList),
/* harmony export */   getIssueParticipantList: () => (/* binding */ getIssueParticipantList),
/* harmony export */   getListOfIssueAttachments: () => (/* binding */ getListOfIssueAttachments),
/* harmony export */   getListOfIssueCommentNotifications: () => (/* binding */ getListOfIssueCommentNotifications),
/* harmony export */   getListOfIssueLinkedSharedFiles: () => (/* binding */ getListOfIssueLinkedSharedFiles),
/* harmony export */   linkSharedFilesToIssue: () => (/* binding */ linkSharedFilesToIssue),
/* harmony export */   removeLinkToSharedFileFromIssue: () => (/* binding */ removeLinkToSharedFileFromIssue),
/* harmony export */   updateIssue: () => (/* binding */ updateIssue),
/* harmony export */   updateIssueComment: () => (/* binding */ updateIssueComment)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get Issue List 課題一覧の取得
 *
 * Returns list of issues.
 */
function getIssueList(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGetFile)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiDelete)({
        config,
        path: "issues/:issueIdOrKey/sharedFiles/:id",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogLicenseApi.ts":
/*!********************************************!*\
  !*** ./src/endpoints/BacklogLicenseApi.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getLicence: () => (/* binding */ getLicence)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");

/**
 * Get Licence ライセンス情報の取得
 *
 * Returns licence.
 */
function getLicence(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "space/licence",
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogNotificationApi.ts":
/*!*************************************************!*\
  !*** ./src/endpoints/BacklogNotificationApi.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   countNotification: () => (/* binding */ countNotification),
/* harmony export */   getNotification: () => (/* binding */ getNotification),
/* harmony export */   readNotification: () => (/* binding */ readNotification),
/* harmony export */   resetUnreadNotificationCount: () => (/* binding */ resetUnreadNotificationCount)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get Notification お知らせ一覧の取得
 *
 * Returns own notifications.
 */
function getNotification(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPost)({
        config,
        path: "notifications/markAsRead",
        context,
    });
}
/**
 * Changes notifications read. お知らせの既読化
 *
 * Changes notifications read.
 */
function readNotification(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPostNoContent)({
        config,
        path: "notifications/:id/markAsRead",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogProjectApi.ts":
/*!********************************************!*\
  !*** ./src/endpoints/BacklogProjectApi.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addCategory: () => (/* binding */ addCategory),
/* harmony export */   addCustomField: () => (/* binding */ addCustomField),
/* harmony export */   addIssueType: () => (/* binding */ addIssueType),
/* harmony export */   addListItemForListTypeCustomField: () => (/* binding */ addListItemForListTypeCustomField),
/* harmony export */   addProject: () => (/* binding */ addProject),
/* harmony export */   addProjectAdministrator: () => (/* binding */ addProjectAdministrator),
/* harmony export */   addProjectUser: () => (/* binding */ addProjectUser),
/* harmony export */   addStatus: () => (/* binding */ addStatus),
/* harmony export */   addVersionMilestone: () => (/* binding */ addVersionMilestone),
/* harmony export */   deleteCategory: () => (/* binding */ deleteCategory),
/* harmony export */   deleteCustomField: () => (/* binding */ deleteCustomField),
/* harmony export */   deleteIssueType: () => (/* binding */ deleteIssueType),
/* harmony export */   deleteListItemForListTypeCustomField: () => (/* binding */ deleteListItemForListTypeCustomField),
/* harmony export */   deleteProject: () => (/* binding */ deleteProject),
/* harmony export */   deleteProjectAdministrator: () => (/* binding */ deleteProjectAdministrator),
/* harmony export */   deleteProjectUser: () => (/* binding */ deleteProjectUser),
/* harmony export */   deleteStatus: () => (/* binding */ deleteStatus),
/* harmony export */   deleteVersion: () => (/* binding */ deleteVersion),
/* harmony export */   getCategoryList: () => (/* binding */ getCategoryList),
/* harmony export */   getCustomFieldList: () => (/* binding */ getCustomFieldList),
/* harmony export */   getFile: () => (/* binding */ getFile),
/* harmony export */   getIssueTypeList: () => (/* binding */ getIssueTypeList),
/* harmony export */   getListOfProjectAdministrators: () => (/* binding */ getListOfProjectAdministrators),
/* harmony export */   getListOfSharedFiles: () => (/* binding */ getListOfSharedFiles),
/* harmony export */   getPriorityList: () => (/* binding */ getPriorityList),
/* harmony export */   getProject: () => (/* binding */ getProject),
/* harmony export */   getProjectDiskUsage: () => (/* binding */ getProjectDiskUsage),
/* harmony export */   getProjectIcon: () => (/* binding */ getProjectIcon),
/* harmony export */   getProjectList: () => (/* binding */ getProjectList),
/* harmony export */   getProjectRecentUpdates: () => (/* binding */ getProjectRecentUpdates),
/* harmony export */   getProjectUserList: () => (/* binding */ getProjectUserList),
/* harmony export */   getResolutionList: () => (/* binding */ getResolutionList),
/* harmony export */   getStatusList: () => (/* binding */ getStatusList),
/* harmony export */   getStatusListOfProject: () => (/* binding */ getStatusListOfProject),
/* harmony export */   getVersionMilestoneList: () => (/* binding */ getVersionMilestoneList),
/* harmony export */   updateCategory: () => (/* binding */ updateCategory),
/* harmony export */   updateCustomField: () => (/* binding */ updateCustomField),
/* harmony export */   updateIssueType: () => (/* binding */ updateIssueType),
/* harmony export */   updateListItemForListTypeCustomField: () => (/* binding */ updateListItemForListTypeCustomField),
/* harmony export */   updateOrderOfStatus: () => (/* binding */ updateOrderOfStatus),
/* harmony export */   updateProject: () => (/* binding */ updateProject),
/* harmony export */   updateStatus: () => (/* binding */ updateStatus),
/* harmony export */   updateVersionMilestone: () => (/* binding */ updateVersionMilestone)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get Status List 状態一覧の取得
 *
 * Returns list of statuses.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Status List of Project.
 */
function getStatusList(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Get Status List of Project プロジェクトの状態一覧の取得
 *
 * Returns list of status in the project.
 */
function getStatusListOfProject(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/statuses",
        params,
        context,
    });
}
/**
 * Get Priority List 優先度一覧の取得
 *
 * Returns list of priorities.
 */
function getPriorityList(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "priorities",
        context,
    });
}
/**
 * Get Resolution List 完了理由一覧の取得
 *
 * Returns list of resolutions.
 */
function getResolutionList(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "resolutions",
        context,
    });
}
/**
 * Get Project List プロジェクト一覧の取得
 *
 * Returns list of projects.
 */
function getProjectList(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects",
        params,
        context,
    });
}
/**
 * Add Project プロジェクトの追加
 *
 * Adds new project.
 */
function addProject(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "projects",
        params,
        context,
    });
}
/**
 * Get Project プロジェクト情報の取得
 *
 * Returns information about project.
 */
function getProject(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey",
        params,
        context,
    });
}
/**
 * Update Project プロジェクト情報の更新
 *
 * Updates information about project.
 */
function updateProject(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
        config,
        path: "projects/:projectIdOrKey",
        params,
        context,
    });
}
/**
 * Delete Project プロジェクトの削除
 *
 * Deletes project.
 */
function deleteProject(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey",
        params,
        context,
    });
}
/**
 * Get Project Icon プロジェクトアイコンの取得
 *
 * Downloads project icon.
 */
function getProjectIcon(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGetFile)({
        config,
        path: "projects/:projectIdOrKey/image",
        params,
        context,
    });
}
/**
 * Get Project Recent Updates プロジェクトの最近の活動の取得
 *
 * Returns recent update in the project.
 */
function getProjectRecentUpdates(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/activities",
        params,
        context,
    });
}
/**
 * Add Project User プロジェクトユーザーの追加
 *
 * Adds user to list of project members.
 */
function addProjectUser(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/users",
        params,
        context,
    });
}
/**
 * Get Project User List プロジェクトユーザー一覧の取得
 *
 * Returns list of project members.
 */
function getProjectUserList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/users",
        params,
        context,
    });
}
/**
 * Delete Project User プロジェクトユーザーの削除
 *
 * Removes user from list project members.
 */
function deleteProjectUser(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/users",
        params,
        context,
    });
}
/**
 * Add Project Administrator プロジェクト管理者の追加
 *
 * Adds “Project Administrator” role to user
 */
function addProjectAdministrator(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/administrators",
        params,
        context,
    });
}
/**
 * Get List of Project Administrators プロジェクト管理者一覧の取得
 *
 * Returns list of users who has Project Administrator role
 */
function getListOfProjectAdministrators(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/administrators",
        params,
        context,
    });
}
/**
 * Delete Project Administrator プロジェクト管理者の削除
 *
 * Removes Project Administrator role from user
 */
function deleteProjectAdministrator(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/administrators",
        params,
        context,
    });
}
/**
 * Add Status 状態の追加
 *
 * Adds new Status to the project. You can create up to 8 custom statuses within a Project aside from the 4 default.
 */
function addStatus(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/statuses",
        params,
        context,
    });
}
/**
 * Update Status 状態情報の更新
 *
 * Updates information about Status.
 */
function updateStatus(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
        config,
        path: "projects/:projectIdOrKey/statuses/:id",
        params,
        context,
    });
}
/**
 * Delete Status 状態の削除
 *
 * Deletes Status.
 */
function deleteStatus(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/statuses/:id",
        params,
        context,
    });
}
/**
 * Update Order of Status 状態の並び替え
 *
 * Updates order about Status.
 */
function updateOrderOfStatus(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
        config,
        path: "projects/:projectIdOrKey/statuses/updateDisplayOrder",
        params,
        context,
    });
}
/**
 * Get Issue Type List 種別一覧の取得
 *
 * Returns list of Issue Types in the project.
 */
function getIssueTypeList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/issueTypes",
        params,
        context,
    });
}
/**
 * Add Issue Type 種別の追加
 *
 * Adds new Issue Type to the project.
 */
function addIssueType(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/issueTypes",
        params,
        context,
    });
}
/**
 * Update Issue Type 種別情報の更新
 *
 * Updates information about Issue Type.
 */
function updateIssueType(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
        config,
        path: "projects/:projectIdOrKey/issueTypes/:id",
        params,
        context,
    });
}
/**
 * Update Issue Type 種別情報の更新
 *
 * Updates information about Issue Type.
 */
function deleteIssueType(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/issueTypes/:id",
        params,
        context,
    });
}
/**
 * Get Category List カテゴリー一覧の取得
 *
 * Returns list of Categories in the project.
 */
function getCategoryList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/categories",
        params,
        context,
    });
}
/**
 * Add Category カテゴリーの追加
 *
 * Adds new Category to the project.
 */
function addCategory(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/categories",
        params,
        context,
    });
}
/**
 * Update Category カテゴリー情報の更新
 *
 * Updates information about Category.
 */
function updateCategory(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
        config,
        path: "projects/:projectIdOrKey/categories/:id",
        params,
        context,
    });
}
/**
 * Delete Category カテゴリーの削除
 *
 * Deletes Category.
 */
function deleteCategory(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/categories/:id",
        params,
        context,
    });
}
/**
 * Get Version/Milestone List バージョン(マイルストーン)一覧の取得
 *
 * Returns list of Versions/Milestones in the project.
 */
function getVersionMilestoneList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/versions",
        params,
        context,
    });
}
/**
 * Add Version/Milestone バージョン(マイルストーン)の追加
 *
 * Adds new Version/Milestone to the project.
 */
function addVersionMilestone(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/versions",
        params,
        context,
    });
}
/**
 * Update Version/Milestone バージョン(マイルストーン)情報の更新
 *
 * Updates information about Version/Milestone.
 */
function updateVersionMilestone(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
        config,
        path: "projects/:projectIdOrKey/versions/:id",
        params,
        context,
    });
}
/**
 * Delete Version バージョン(マイルストーン)の削除
 *
 * Deletes Version.
 */
function deleteVersion(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/versions/:id",
        params,
        context,
    });
}
/**
 * Get Custom Field List カスタム属性一覧の取得
 *
 * Returns list of Custom Fields in the project.
 *
 */
function getCustomFieldList(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Add Custom Field カスタム属性の追加
 *
 * Adds new Custom Field to the project.
 */
function addCustomField(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Update Custom Field カスタム属性の更新
 *
 * Updates Custom Field.
 */
function updateCustomField(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Delete Custom Field カスタム属性の削除
 *
 * Deletes Custom Field.
 */
function deleteCustomField(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Add List Item for List Type Custom Field 選択リストカスタム属性のリスト項目の追加
 *
 * Adds new list item for list type custom field.
 * Only administrator can call this API if the option “Add items in adding or editing issues” is disabled in settings.
 * Calling API fails if specified custom field’s type is not a list.
 */
function addListItemForListTypeCustomField(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Update List Item for List Type Custom Field 選択リストカスタム属性のリスト項目の更新
 *
 * Updates list item for list type custom field. Calling API fails if specified custom field’s type is not a list.
 */
function updateListItemForListTypeCustomField(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Delete List Item for List Type Custom Field 選択リストカスタム属性のリスト項目の削除
 *
 * Deletes list item for list type custom field. Calling API fails if specified custom field’s type is not a list.
 */
function deleteListItemForListTypeCustomField(config, params, context) {
    throw new Error("Method not implemented.");
}
/**
 * Get List of Shared Files 共有ファイル一覧の取得
 *
 * Gets list of Shared Files.
 */
function getListOfSharedFiles(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/files/metadata/:path",
        params,
        context,
    });
}
/**
 * Get File 共有ファイルのダウンロード
 *
 * Downloads the file.
 */
function getFile(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGetFile)({
        config,
        path: "projects/:projectIdOrKey/files/:sharedFileId",
        params,
        context,
    });
}
/**
 * Get Project Disk Usage プロジェクトの容量使用状況の取得
 *
 * Returns information about project disk usage.
 */
function getProjectDiskUsage(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/diskUsage",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogRateLimitApi.ts":
/*!**********************************************!*\
  !*** ./src/endpoints/BacklogRateLimitApi.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getRateLimit: () => (/* binding */ getRateLimit)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");

/**
 * Get Rate Limit レート制限情報の取得
 *
 * Return information about the rate limit currently applied to you.
 */
function getRateLimit(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "rateLimit",
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogRepositoryApi.ts":
/*!***********************************************!*\
  !*** ./src/endpoints/BacklogRepositoryApi.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addPullRequest: () => (/* binding */ addPullRequest),
/* harmony export */   addPullRequestComment: () => (/* binding */ addPullRequestComment),
/* harmony export */   deletePullRequestAttachments: () => (/* binding */ deletePullRequestAttachments),
/* harmony export */   downloadPullRequestAttachment: () => (/* binding */ downloadPullRequestAttachment),
/* harmony export */   getGitRepository: () => (/* binding */ getGitRepository),
/* harmony export */   getListOfGitRepositories: () => (/* binding */ getListOfGitRepositories),
/* harmony export */   getListOfPullRequestAttachment: () => (/* binding */ getListOfPullRequestAttachment),
/* harmony export */   getNumberOfPullRequestComments: () => (/* binding */ getNumberOfPullRequestComments),
/* harmony export */   getNumberOfPullRequests: () => (/* binding */ getNumberOfPullRequests),
/* harmony export */   getPullRequest: () => (/* binding */ getPullRequest),
/* harmony export */   getPullRequestComment: () => (/* binding */ getPullRequestComment),
/* harmony export */   getPullRequestList: () => (/* binding */ getPullRequestList),
/* harmony export */   updatePullRequest: () => (/* binding */ updatePullRequest),
/* harmony export */   updatePullRequestCommentInformation: () => (/* binding */ updatePullRequestCommentInformation)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get List of Git Repositories Gitリポジトリ一覧の取得
 *
 * Returns list of Git repositories.
 */
function getListOfGitRepositories(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGetFile)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/attachments/:attachmentId",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogSpaceApi.ts":
/*!******************************************!*\
  !*** ./src/endpoints/BacklogSpaceApi.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getRecentUpdates: () => (/* binding */ getRecentUpdates),
/* harmony export */   getSpace: () => (/* binding */ getSpace),
/* harmony export */   getSpaceDiskUsage: () => (/* binding */ getSpaceDiskUsage),
/* harmony export */   getSpaceLogo: () => (/* binding */ getSpaceLogo),
/* harmony export */   getSpaceNotification: () => (/* binding */ getSpaceNotification),
/* harmony export */   postAttachmentFile: () => (/* binding */ postAttachmentFile),
/* harmony export */   updateSpaceNotification: () => (/* binding */ updateSpaceNotification)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get Space スペース情報の取得
 *
 * Returns information about your space.
 */
function getSpace(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "space",
        context,
    });
}
/**
 * Get Recent Updates 最近の更新の取得
 *
 * Returns recent updates in your space.
 */
function getRecentUpdates(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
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
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGetFile)({
        config,
        path: "space/image",
        context,
    });
}
/**
 * Get Space Notification スペースのお知らせの取得
 *
 * Returns space notification.
 */
function getSpaceNotification(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "space/notification",
        context,
    });
}
/**
 * Update Space Notification スペースのお知らせの更新
 *
 * Updates space notification.
 */
function updateSpaceNotification(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPut)({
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
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "space/diskUsage",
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    const data = new FormData();
    let contents;
    if (params.contents instanceof Blob) {
        contents = params.contents;
    }
    else {
        contents = new Blob([params.contents], { type: "text/plain" });
    }
    data.append("file", contents, params.filename);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPostData)({
        config,
        path: "space/attachment",
        params: data,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogStarApi.ts":
/*!*****************************************!*\
  !*** ./src/endpoints/BacklogStarApi.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addStar: () => (/* binding */ addStar)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Add Star スターの追加
 *
 * Adds star.
 */
function addStar(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPostNoContent)({
        config,
        path: "stars",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogTeamApi.ts":
/*!*****************************************!*\
  !*** ./src/endpoints/BacklogTeamApi.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addProjectTeam: () => (/* binding */ addProjectTeam),
/* harmony export */   addTeam: () => (/* binding */ addTeam),
/* harmony export */   deleteProjectTeam: () => (/* binding */ deleteProjectTeam),
/* harmony export */   deleteTeam: () => (/* binding */ deleteTeam),
/* harmony export */   getListOfTeams: () => (/* binding */ getListOfTeams),
/* harmony export */   getProjectTeamList: () => (/* binding */ getProjectTeamList),
/* harmony export */   getTeam: () => (/* binding */ getTeam),
/* harmony export */   getTeamIcon: () => (/* binding */ getTeamIcon),
/* harmony export */   updateTeam: () => (/* binding */ updateTeam)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get List of Teams チーム一覧の取得
 *
 * Returns list of teams.
 */
function getListOfTeams(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "teams",
        params,
        context,
    });
}
/**
 * Add Team チームの追加
 *
 * Adds new team. You can’t use this API at new plan space.
 *
 */
function addTeam(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Get Team チーム情報の取得
 *
 * Returns information about team.
 */
function getTeam(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "teams/:teamId",
        params,
        context,
    });
}
/**
 * Update Team チーム情報の更新
 *
 * Updates information about team. You can’t use this API at new plan space.
 *
 */
function updateTeam(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Delete Team チームの削除
 *
 * Deletes team. You can’t use this API at new plan space.
 *
 */
function deleteTeam(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Get Team Icon チームアイコンの取得
 *
 * Downloads team icon.
 */
function getTeamIcon(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGetFile)({
        config,
        path: "teams/:teamId/icon",
        params,
        context,
    });
}
/**
 * Get Project Team List プロジェクトチーム一覧の取得
 *
 * Returns list of project teams.
 */
function getProjectTeamList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "projects/:projectIdOrKey/teams",
        params,
        context,
    });
}
/**
 * Add Project Team プロジェクトチームの追加
 *
 * Add team to project.
 */
function addProjectTeam(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPost)({
        config,
        path: "projects/:projectIdOrKey/teams",
        params,
        context,
    });
}
/**
 * Delete Project Team プロジェクトチームの削除
 *
 * Removes a team from the project.
 */
function deleteProjectTeam(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/teams",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogUserApi.ts":
/*!*****************************************!*\
  !*** ./src/endpoints/BacklogUserApi.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addRecentlyViewedIssue: () => (/* binding */ addRecentlyViewedIssue),
/* harmony export */   addRecentlyViewedWiki: () => (/* binding */ addRecentlyViewedWiki),
/* harmony export */   addUser: () => (/* binding */ addUser),
/* harmony export */   countUserReceivedStars: () => (/* binding */ countUserReceivedStars),
/* harmony export */   deleteUser: () => (/* binding */ deleteUser),
/* harmony export */   getListOfRecentlyViewedIssues: () => (/* binding */ getListOfRecentlyViewedIssues),
/* harmony export */   getListOfRecentlyViewedProjects: () => (/* binding */ getListOfRecentlyViewedProjects),
/* harmony export */   getListOfRecentlyViewedWikis: () => (/* binding */ getListOfRecentlyViewedWikis),
/* harmony export */   getOwnUser: () => (/* binding */ getOwnUser),
/* harmony export */   getReceivedStarList: () => (/* binding */ getReceivedStarList),
/* harmony export */   getUser: () => (/* binding */ getUser),
/* harmony export */   getUserIcon: () => (/* binding */ getUserIcon),
/* harmony export */   getUserList: () => (/* binding */ getUserList),
/* harmony export */   getUserRecentUpdates: () => (/* binding */ getUserRecentUpdates),
/* harmony export */   updateUser: () => (/* binding */ updateUser)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get User List ユーザー一覧の取得
 *
 * Returns list of users in your space.
 */
function getUserList(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users",
        context,
    });
}
/**
 * Get User ユーザー情報の取得
 *
 * Returns information about user.
 */
function getUser(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users/:userId",
        params,
        context: context,
    });
}
/**
 * Add User ユーザーの追加
 *
 * Adds new user to the space. “Project Administrator” cannot add “Admin” user. You can’t use this API at new plan space.
 *
 */
function addUser(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Update User ユーザーの更新
 *
 * Updates information about user. You can’t use this API at new plan space.
 *
 */
function updateUser(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Delete User ユーザーの削除
 *
 * Deletes user from the space. You can’t use this API at new plan space.
 *
 */
function deleteUser(config, params, context) {
    throw new Error("not supported.");
}
/**
 * Get Own User 認証ユーザー情報の取得
 *
 * Returns own information about user.
 */
function getOwnUser(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users/myself",
        context: context,
    });
}
/**
 * Get User Icon ユーザーアイコンの取得
 *
 * Downloads user icon.
 */
function getUserIcon(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGetFile)({
        config,
        path: "users/:userId/icon",
        params,
        context,
    });
}
/**
 * Get User Recent Updates ユーザーの最近の活動の取得
 *
 * Returns user’s recent updates
 */
function getUserRecentUpdates(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users/:userId/activities",
        params,
        context: context,
    });
}
/**
 * Get Received Star List ユーザーの受け取ったスター一覧の取得
 *
 * Returns the list of stars that user received.
 */
function getReceivedStarList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users/:userId/stars",
        params,
        context: context,
    });
}
/**
 * Count User Received Stars ユーザーの受け取ったスターの数の取得
 *
 * Returns the list of stars that user received.
 */
function countUserReceivedStars(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users/:userId/stars/count",
        params,
        context: context,
    });
}
/**
 * Get List of Recently Viewed Issues 自分が最近見た課題一覧の取得
 *
 * Returns list of issues which the user viewed recently.
 */
function getListOfRecentlyViewedIssues(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users/myself/recentlyViewedIssues",
        context: context,
        params,
    });
}
/**
 * Add Recently Viewed Issue 自分が最近見た課題の追加
 *
 * Add an issue which the user viewed recently.
 */
function addRecentlyViewedIssue(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPost)({
        config,
        path: "users/myself/recentlyViewedIssues",
        context: context,
        params,
    });
}
/**
 * Get List of Recently Viewed Projects 自分が最近見たプロジェクト一覧の取得
 *
 * Returns list of projects which the user viewed recently.
 */
function getListOfRecentlyViewedProjects(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users/myself/recentlyViewedProjects",
        context: context,
        params,
    });
}
/**
 * Get List of Recently Viewed Wikis 自分が最近見たWiki一覧の取得
 *
 * Returns list of Wikis which the user viewed recently.
 */
function getListOfRecentlyViewedWikis(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiGet)({
        config,
        path: "users/myself/recentlyViewedWikis",
        context: context,
        params,
    });
}
/**
 * Add Recently Viewed Wiki 自分が最近見たWikiの追加
 *
 * AAdd a wiki which the user viewed recently.
 */
function addRecentlyViewedWiki(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.requestApiPost)({
        config,
        path: "users/myself/recentlyViewedWikis",
        context: context,
        params,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogWatchingApi.ts":
/*!*********************************************!*\
  !*** ./src/endpoints/BacklogWatchingApi.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addWatching: () => (/* binding */ addWatching),
/* harmony export */   countWatching: () => (/* binding */ countWatching),
/* harmony export */   deleteWatching: () => (/* binding */ deleteWatching),
/* harmony export */   getWatching: () => (/* binding */ getWatching),
/* harmony export */   getWatchingList: () => (/* binding */ getWatchingList),
/* harmony export */   markWatchingAsRead: () => (/* binding */ markWatchingAsRead),
/* harmony export */   updateWatching: () => (/* binding */ updateWatching)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get Watching List ウォッチ一覧の取得
 *
 * Returns list of your watching issues.
 */
function getWatchingList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "users/:userId/watchings",
        params,
        context,
    });
}
/**
 * Count Watching ウォッチ数の取得
 *
 * Returns the number of your watching issues.
 */
function countWatching(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "users/:userId/watchings/count",
        params,
        context,
    });
}
/**
 * Get Watching ウォッチ情報の取得
 *
 * Returns the information about a watching.
 */
function getWatching(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "watchings/:watchingId",
        params,
        context,
    });
}
/**
 * Add Watching ウォッチの追加
 *
 * Adds a watching. User can add a own watching.
 */
function addWatching(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "watchings",
        params,
        context,
    });
}
/**
 * Update Watching ウォッチの更新
 *
 * Updates a watching. User can update own note.
 */
function updateWatching(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
        config,
        path: "watchings/:watchingId",
        params,
        context,
    });
}
/**
 * Delete Watching ウォッチの削除
 *
 * Deletes a own watching. User can delete a own watching.
 */
function deleteWatching(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "watchings/:watchingId",
        params,
        context,
    });
}
/**
 * Mark Watching as Read ウォッチの既読化
 *
 * Mark a watching as read.
 */
function markWatchingAsRead(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPostNoContent)({
        config,
        path: "watchings/:watchingId/markAsRead",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogWebhookApi.ts":
/*!********************************************!*\
  !*** ./src/endpoints/BacklogWebhookApi.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addWebhook: () => (/* binding */ addWebhook),
/* harmony export */   deleteWebhook: () => (/* binding */ deleteWebhook),
/* harmony export */   getListOfWebhooks: () => (/* binding */ getListOfWebhooks),
/* harmony export */   getWebhook: () => (/* binding */ getWebhook),
/* harmony export */   updateWebhook: () => (/* binding */ updateWebhook)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get List of Webhooks Webhook一覧の取得
 *
 * Returns list of webhooks.
 */
function getListOfWebhooks(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "projects/:projectIdOrKey/webhooks/:webhookId",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/BacklogWikiApi.ts":
/*!*****************************************!*\
  !*** ./src/endpoints/BacklogWikiApi.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addWikiPage: () => (/* binding */ addWikiPage),
/* harmony export */   attachFileToWiki: () => (/* binding */ attachFileToWiki),
/* harmony export */   countWikiPage: () => (/* binding */ countWikiPage),
/* harmony export */   deleteWikiPage: () => (/* binding */ deleteWikiPage),
/* harmony export */   getListOfSharedFilesOnWiki: () => (/* binding */ getListOfSharedFilesOnWiki),
/* harmony export */   getListOfWikiAttachments: () => (/* binding */ getListOfWikiAttachments),
/* harmony export */   getWikiPage: () => (/* binding */ getWikiPage),
/* harmony export */   getWikiPageAttachment: () => (/* binding */ getWikiPageAttachment),
/* harmony export */   getWikiPageHistory: () => (/* binding */ getWikiPageHistory),
/* harmony export */   getWikiPageList: () => (/* binding */ getWikiPageList),
/* harmony export */   getWikiPageStar: () => (/* binding */ getWikiPageStar),
/* harmony export */   getWikiPageTagList: () => (/* binding */ getWikiPageTagList),
/* harmony export */   linkSharedFilesToWiki: () => (/* binding */ linkSharedFilesToWiki),
/* harmony export */   removeLinkToSharedFileFromWiki: () => (/* binding */ removeLinkToSharedFileFromWiki),
/* harmony export */   removeWikiAttachment: () => (/* binding */ removeWikiAttachment),
/* harmony export */   updateWikiPage: () => (/* binding */ updateWikiPage)
/* harmony export */ });
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


/**
 * Get Wiki Page List Wikiページ一覧の取得
 *
 * Returns list of Wiki pages.
 */
function getWikiPageList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "wikis",
        params,
        context,
    });
}
/**
 * Count Wiki Page Wikiページ数の取得
 *
 * Returns number of Wiki pages.
 */
function countWikiPage(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "wikis/count",
        params,
        context,
    });
}
/**
 * Get Wiki Page Tag List Wikiページタグ一覧の取得

 *
 * Returns list of tags that are used in the project.
 */
function getWikiPageTagList(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "wikis/tags",
        params,
        context,
    });
}
/**
 * Add Wiki Page Wikiページの追加
 *
 * Adds new Wiki page.
 */
function addWikiPage(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "wikis",
        params,
        context,
    });
}
/**
 * Get Wiki Page Wikiページ情報の取得
 *
 * Returns information about Wiki page.
 */
function getWikiPage(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "wikis/:wikiId",
        params,
        context,
    });
}
/**
 * Update Wiki Page Wikiページ情報の更新
 *
 * Updates information about Wiki page.
 */
function updateWikiPage(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPatch)({
        config,
        path: "wikis/:wikiId",
        params,
        context,
    });
}
/**
 * Delete Wiki Page Wikiページの削除
 *
 * Deletes Wiki page.
 */
function deleteWikiPage(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "wikis/:wikiId",
        params,
        context,
    });
}
/**
 * Get List of Wiki attachments Wiki添付ファイル一覧の取得
 *
 * Gets list of files attached to Wiki.
 */
function getListOfWikiAttachments(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "wikis/:wikiId/attachments",
        params,
        context,
    });
}
/**
 * Attach File to Wiki Wiki添付ファイルの追加
 *
 * Attaches file to Wiki
 */
function attachFileToWiki(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "wikis/:wikiId/attachments",
        params,
        context,
    });
}
/**
 * Get Wiki Page Attachment Wiki添付ファイルのダウンロード
 *
 * Downloads Wiki page’s attachment file.
 */
function getWikiPageAttachment(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGetFile)({
        config,
        path: "wikis/:wikiId/attachments/:attachmentId",
        params,
        context,
    });
}
/**
 * Remove Wiki Attachment Wikiページの削除
 *
 * Removes files attached to Wiki.
 */
function removeWikiAttachment(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "wikis/:wikiId/attachments/:attachmentId",
        params,
        context,
    });
}
/**
 * Get List of Shared Files on Wiki Wiki共有ファイル一覧の取得
 *
 * Returns the list of Shared Files on Wiki.
 */
function getListOfSharedFilesOnWiki(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "wikis/:wikiId/sharedFiles",
        params,
        context,
    });
}
/**
 * Link Shared Files to Wiki Wikiに共有ファイルをリンク
 *
 * Links Shared Files to Wiki.
 */
function linkSharedFilesToWiki(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiPost)({
        config,
        path: "wikis/:wikiId/sharedFiles",
        params,
        context,
    });
}
/**
 * Remove Link to Shared File from Wiki Wikiの共有ファイルのリンクを解除
 *
 * Removes link to shared file from Wiki.
 */
function removeLinkToSharedFileFromWiki(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiDelete)({
        config,
        path: "wikis/:wikiId/sharedFiles/:id",
        params,
        context,
    });
}
/**
 * Get Wiki Page History Wikiページ更新履歴一覧の取得
 *
 * Returns history of Wiki page.
 */
function getWikiPageHistory(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "wikis/:wikiId/history",
        params,
        context,
    });
}
/**
 * Get Wiki Page Star Wikiページのスター一覧の取得
 *
 * Returns list of stars received on the Wiki page.
 */
function getWikiPageStar(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_1__.requestApiGet)({
        config,
        path: "wikis/:wikiId/stars",
        params,
        context,
    });
}


/***/ }),

/***/ "./src/endpoints/index.ts":
/*!********************************!*\
  !*** ./src/endpoints/index.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addCategory: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addCategory),
/* harmony export */   addCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addCustomField),
/* harmony export */   addGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.addGroup),
/* harmony export */   addIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.addIssue),
/* harmony export */   addIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.addIssueComment),
/* harmony export */   addIssueType: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addIssueType),
/* harmony export */   addIssuecommentNotification: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.addIssuecommentNotification),
/* harmony export */   addListItemForListTypeCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addListItemForListTypeCustomField),
/* harmony export */   addProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addProject),
/* harmony export */   addProjectAdministrator: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addProjectAdministrator),
/* harmony export */   addProjectGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.addProjectGroup),
/* harmony export */   addProjectTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.addProjectTeam),
/* harmony export */   addProjectUser: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addProjectUser),
/* harmony export */   addPullRequest: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.addPullRequest),
/* harmony export */   addPullRequestComment: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.addPullRequestComment),
/* harmony export */   addRecentlyViewedIssue: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.addRecentlyViewedIssue),
/* harmony export */   addRecentlyViewedWiki: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.addRecentlyViewedWiki),
/* harmony export */   addStar: () => (/* reexport safe */ _BacklogStarApi__WEBPACK_IMPORTED_MODULE_8__.addStar),
/* harmony export */   addStatus: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addStatus),
/* harmony export */   addTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.addTeam),
/* harmony export */   addUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.addUser),
/* harmony export */   addVersionMilestone: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addVersionMilestone),
/* harmony export */   addWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.addWatching),
/* harmony export */   addWebhook: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_12__.addWebhook),
/* harmony export */   addWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.addWikiPage),
/* harmony export */   attachFileToWiki: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.attachFileToWiki),
/* harmony export */   countIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.countIssue),
/* harmony export */   countIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.countIssueComment),
/* harmony export */   countNotification: () => (/* reexport safe */ _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_4__.countNotification),
/* harmony export */   countUserReceivedStars: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.countUserReceivedStars),
/* harmony export */   countWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.countWatching),
/* harmony export */   countWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.countWikiPage),
/* harmony export */   deleteCategory: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteCategory),
/* harmony export */   deleteCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteCustomField),
/* harmony export */   deleteGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.deleteGroup),
/* harmony export */   deleteIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.deleteIssue),
/* harmony export */   deleteIssueAttachment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.deleteIssueAttachment),
/* harmony export */   deleteIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.deleteIssueComment),
/* harmony export */   deleteIssueType: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteIssueType),
/* harmony export */   deleteListItemForListTypeCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteListItemForListTypeCustomField),
/* harmony export */   deleteProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteProject),
/* harmony export */   deleteProjectAdministrator: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteProjectAdministrator),
/* harmony export */   deleteProjectGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.deleteProjectGroup),
/* harmony export */   deleteProjectTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.deleteProjectTeam),
/* harmony export */   deleteProjectUser: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteProjectUser),
/* harmony export */   deletePullRequestAttachments: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.deletePullRequestAttachments),
/* harmony export */   deleteStatus: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteStatus),
/* harmony export */   deleteTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.deleteTeam),
/* harmony export */   deleteUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.deleteUser),
/* harmony export */   deleteVersion: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteVersion),
/* harmony export */   deleteWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.deleteWatching),
/* harmony export */   deleteWebhook: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_12__.deleteWebhook),
/* harmony export */   deleteWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.deleteWikiPage),
/* harmony export */   downloadPullRequestAttachment: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.downloadPullRequestAttachment),
/* harmony export */   getActivity: () => (/* reexport safe */ _BacklogActivityApi__WEBPACK_IMPORTED_MODULE_0__.getActivity),
/* harmony export */   getCategoryList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getCategoryList),
/* harmony export */   getCustomFieldList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getCustomFieldList),
/* harmony export */   getFile: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getFile),
/* harmony export */   getGitRepository: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.getGitRepository),
/* harmony export */   getGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.getGroup),
/* harmony export */   getGroupIcon: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.getGroupIcon),
/* harmony export */   getIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getIssue),
/* harmony export */   getIssueAttachment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getIssueAttachment),
/* harmony export */   getIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getIssueComment),
/* harmony export */   getIssueCommentList: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getIssueCommentList),
/* harmony export */   getIssueList: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getIssueList),
/* harmony export */   getIssueParticipantList: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getIssueParticipantList),
/* harmony export */   getIssueTypeList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getIssueTypeList),
/* harmony export */   getLicence: () => (/* reexport safe */ _BacklogLicenseApi__WEBPACK_IMPORTED_MODULE_3__.getLicence),
/* harmony export */   getListOfGitRepositories: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.getListOfGitRepositories),
/* harmony export */   getListOfGroups: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.getListOfGroups),
/* harmony export */   getListOfIssueAttachments: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getListOfIssueAttachments),
/* harmony export */   getListOfIssueCommentNotifications: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getListOfIssueCommentNotifications),
/* harmony export */   getListOfIssueLinkedSharedFiles: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.getListOfIssueLinkedSharedFiles),
/* harmony export */   getListOfProjectAdministrators: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getListOfProjectAdministrators),
/* harmony export */   getListOfPullRequestAttachment: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.getListOfPullRequestAttachment),
/* harmony export */   getListOfRecentlyViewedIssues: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getListOfRecentlyViewedIssues),
/* harmony export */   getListOfRecentlyViewedProjects: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getListOfRecentlyViewedProjects),
/* harmony export */   getListOfRecentlyViewedWikis: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getListOfRecentlyViewedWikis),
/* harmony export */   getListOfSharedFiles: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getListOfSharedFiles),
/* harmony export */   getListOfSharedFilesOnWiki: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.getListOfSharedFilesOnWiki),
/* harmony export */   getListOfTeams: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.getListOfTeams),
/* harmony export */   getListOfWebhooks: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_12__.getListOfWebhooks),
/* harmony export */   getListOfWikiAttachments: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.getListOfWikiAttachments),
/* harmony export */   getNotification: () => (/* reexport safe */ _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_4__.getNotification),
/* harmony export */   getNumberOfPullRequestComments: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.getNumberOfPullRequestComments),
/* harmony export */   getNumberOfPullRequests: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.getNumberOfPullRequests),
/* harmony export */   getOwnUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getOwnUser),
/* harmony export */   getPriorityList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getPriorityList),
/* harmony export */   getProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProject),
/* harmony export */   getProjectDiskUsage: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectDiskUsage),
/* harmony export */   getProjectGroupList: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.getProjectGroupList),
/* harmony export */   getProjectIcon: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectIcon),
/* harmony export */   getProjectList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectList),
/* harmony export */   getProjectRecentUpdates: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectRecentUpdates),
/* harmony export */   getProjectTeamList: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.getProjectTeamList),
/* harmony export */   getProjectUserList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectUserList),
/* harmony export */   getPullRequest: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.getPullRequest),
/* harmony export */   getPullRequestComment: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.getPullRequestComment),
/* harmony export */   getPullRequestList: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.getPullRequestList),
/* harmony export */   getReceivedStarList: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getReceivedStarList),
/* harmony export */   getRecentUpdates: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_7__.getRecentUpdates),
/* harmony export */   getResolutionList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getResolutionList),
/* harmony export */   getSpace: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_7__.getSpace),
/* harmony export */   getSpaceDiskUsage: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_7__.getSpaceDiskUsage),
/* harmony export */   getSpaceLogo: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_7__.getSpaceLogo),
/* harmony export */   getSpaceNotification: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_7__.getSpaceNotification),
/* harmony export */   getStatusList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getStatusList),
/* harmony export */   getStatusListOfProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getStatusListOfProject),
/* harmony export */   getTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.getTeam),
/* harmony export */   getTeamIcon: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.getTeamIcon),
/* harmony export */   getUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getUser),
/* harmony export */   getUserIcon: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getUserIcon),
/* harmony export */   getUserList: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getUserList),
/* harmony export */   getUserRecentUpdates: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.getUserRecentUpdates),
/* harmony export */   getVersionMilestoneList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getVersionMilestoneList),
/* harmony export */   getWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.getWatching),
/* harmony export */   getWatchingList: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.getWatchingList),
/* harmony export */   getWebhook: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_12__.getWebhook),
/* harmony export */   getWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.getWikiPage),
/* harmony export */   getWikiPageAttachment: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.getWikiPageAttachment),
/* harmony export */   getWikiPageHistory: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.getWikiPageHistory),
/* harmony export */   getWikiPageList: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.getWikiPageList),
/* harmony export */   getWikiPageStar: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.getWikiPageStar),
/* harmony export */   getWikiPageTagList: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.getWikiPageTagList),
/* harmony export */   linkSharedFilesToIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.linkSharedFilesToIssue),
/* harmony export */   linkSharedFilesToWiki: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.linkSharedFilesToWiki),
/* harmony export */   markWatchingAsRead: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.markWatchingAsRead),
/* harmony export */   postAttachmentFile: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_7__.postAttachmentFile),
/* harmony export */   readNotification: () => (/* reexport safe */ _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_4__.readNotification),
/* harmony export */   removeLinkToSharedFileFromIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.removeLinkToSharedFileFromIssue),
/* harmony export */   removeLinkToSharedFileFromWiki: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.removeLinkToSharedFileFromWiki),
/* harmony export */   removeWikiAttachment: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.removeWikiAttachment),
/* harmony export */   resetUnreadNotificationCount: () => (/* reexport safe */ _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_4__.resetUnreadNotificationCount),
/* harmony export */   updateCategory: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateCategory),
/* harmony export */   updateCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateCustomField),
/* harmony export */   updateGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__.updateGroup),
/* harmony export */   updateIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.updateIssue),
/* harmony export */   updateIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__.updateIssueComment),
/* harmony export */   updateIssueType: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateIssueType),
/* harmony export */   updateListItemForListTypeCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateListItemForListTypeCustomField),
/* harmony export */   updateOrderOfStatus: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateOrderOfStatus),
/* harmony export */   updateProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateProject),
/* harmony export */   updatePullRequest: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.updatePullRequest),
/* harmony export */   updatePullRequestCommentInformation: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__.updatePullRequestCommentInformation),
/* harmony export */   updateSpaceNotification: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_7__.updateSpaceNotification),
/* harmony export */   updateStatus: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateStatus),
/* harmony export */   updateTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__.updateTeam),
/* harmony export */   updateUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__.updateUser),
/* harmony export */   updateVersionMilestone: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateVersionMilestone),
/* harmony export */   updateWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__.updateWatching),
/* harmony export */   updateWebhook: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_12__.updateWebhook),
/* harmony export */   updateWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__.updateWikiPage)
/* harmony export */ });
/* harmony import */ var _BacklogActivityApi__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogActivityApi */ "./src/endpoints/BacklogActivityApi.ts");
/* harmony import */ var _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BacklogGroupApi */ "./src/endpoints/BacklogGroupApi.ts");
/* harmony import */ var _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BacklogIssueApi */ "./src/endpoints/BacklogIssueApi.ts");
/* harmony import */ var _BacklogLicenseApi__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BacklogLicenseApi */ "./src/endpoints/BacklogLicenseApi.ts");
/* harmony import */ var _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BacklogNotificationApi */ "./src/endpoints/BacklogNotificationApi.ts");
/* harmony import */ var _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./BacklogProjectApi */ "./src/endpoints/BacklogProjectApi.ts");
/* harmony import */ var _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./BacklogRepositoryApi */ "./src/endpoints/BacklogRepositoryApi.ts");
/* harmony import */ var _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BacklogSpaceApi */ "./src/endpoints/BacklogSpaceApi.ts");
/* harmony import */ var _BacklogStarApi__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./BacklogStarApi */ "./src/endpoints/BacklogStarApi.ts");
/* harmony import */ var _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./BacklogTeamApi */ "./src/endpoints/BacklogTeamApi.ts");
/* harmony import */ var _BacklogUserApi__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./BacklogUserApi */ "./src/endpoints/BacklogUserApi.ts");
/* harmony import */ var _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./BacklogWatchingApi */ "./src/endpoints/BacklogWatchingApi.ts");
/* harmony import */ var _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./BacklogWebhookApi */ "./src/endpoints/BacklogWebhookApi.ts");
/* harmony import */ var _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./BacklogWikiApi */ "./src/endpoints/BacklogWikiApi.ts");
















/***/ }),

/***/ "./src/endpoints/indexnedted.ts":
/*!**************************************!*\
  !*** ./src/endpoints/indexnedted.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addCategory: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addCategory),
/* harmony export */   addCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addCustomField),
/* harmony export */   addGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.addGroup),
/* harmony export */   addIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.addIssue),
/* harmony export */   addIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.addIssueComment),
/* harmony export */   addIssueType: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addIssueType),
/* harmony export */   addIssuecommentNotification: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.addIssuecommentNotification),
/* harmony export */   addListItemForListTypeCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addListItemForListTypeCustomField),
/* harmony export */   addProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addProject),
/* harmony export */   addProjectAdministrator: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addProjectAdministrator),
/* harmony export */   addProjectGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.addProjectGroup),
/* harmony export */   addProjectTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.addProjectTeam),
/* harmony export */   addProjectUser: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addProjectUser),
/* harmony export */   addPullRequest: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.addPullRequest),
/* harmony export */   addPullRequestComment: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.addPullRequestComment),
/* harmony export */   addRecentlyViewedIssue: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.addRecentlyViewedIssue),
/* harmony export */   addRecentlyViewedWiki: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.addRecentlyViewedWiki),
/* harmony export */   addStar: () => (/* reexport safe */ _BacklogStarApi__WEBPACK_IMPORTED_MODULE_9__.addStar),
/* harmony export */   addStatus: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addStatus),
/* harmony export */   addTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.addTeam),
/* harmony export */   addUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.addUser),
/* harmony export */   addVersionMilestone: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.addVersionMilestone),
/* harmony export */   addWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.addWatching),
/* harmony export */   addWebhook: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_13__.addWebhook),
/* harmony export */   addWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.addWikiPage),
/* harmony export */   attachFileToWiki: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.attachFileToWiki),
/* harmony export */   countIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.countIssue),
/* harmony export */   countIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.countIssueComment),
/* harmony export */   countNotification: () => (/* reexport safe */ _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_5__.countNotification),
/* harmony export */   countUserReceivedStars: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.countUserReceivedStars),
/* harmony export */   countWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.countWatching),
/* harmony export */   countWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.countWikiPage),
/* harmony export */   deleteCategory: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteCategory),
/* harmony export */   deleteCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteCustomField),
/* harmony export */   deleteGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.deleteGroup),
/* harmony export */   deleteIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.deleteIssue),
/* harmony export */   deleteIssueAttachment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.deleteIssueAttachment),
/* harmony export */   deleteIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.deleteIssueComment),
/* harmony export */   deleteIssueType: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteIssueType),
/* harmony export */   deleteListItemForListTypeCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteListItemForListTypeCustomField),
/* harmony export */   deleteProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteProject),
/* harmony export */   deleteProjectAdministrator: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteProjectAdministrator),
/* harmony export */   deleteProjectGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.deleteProjectGroup),
/* harmony export */   deleteProjectTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.deleteProjectTeam),
/* harmony export */   deleteProjectUser: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteProjectUser),
/* harmony export */   deletePullRequestAttachments: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.deletePullRequestAttachments),
/* harmony export */   deleteStatus: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteStatus),
/* harmony export */   deleteTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.deleteTeam),
/* harmony export */   deleteUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.deleteUser),
/* harmony export */   deleteVersion: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.deleteVersion),
/* harmony export */   deleteWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.deleteWatching),
/* harmony export */   deleteWebhook: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_13__.deleteWebhook),
/* harmony export */   deleteWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.deleteWikiPage),
/* harmony export */   downloadPullRequestAttachment: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.downloadPullRequestAttachment),
/* harmony export */   getActivity: () => (/* reexport safe */ _BacklogActivityApi__WEBPACK_IMPORTED_MODULE_1__.getActivity),
/* harmony export */   getCategoryList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getCategoryList),
/* harmony export */   getCustomFieldList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getCustomFieldList),
/* harmony export */   getFile: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getFile),
/* harmony export */   getGitRepository: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.getGitRepository),
/* harmony export */   getGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.getGroup),
/* harmony export */   getGroupIcon: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.getGroupIcon),
/* harmony export */   getIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getIssue),
/* harmony export */   getIssueAttachment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getIssueAttachment),
/* harmony export */   getIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getIssueComment),
/* harmony export */   getIssueCommentList: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getIssueCommentList),
/* harmony export */   getIssueList: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getIssueList),
/* harmony export */   getIssueParticipantList: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getIssueParticipantList),
/* harmony export */   getIssueTypeList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getIssueTypeList),
/* harmony export */   getLicence: () => (/* reexport safe */ _BacklogLicenseApi__WEBPACK_IMPORTED_MODULE_4__.getLicence),
/* harmony export */   getListOfGitRepositories: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.getListOfGitRepositories),
/* harmony export */   getListOfGroups: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.getListOfGroups),
/* harmony export */   getListOfIssueAttachments: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getListOfIssueAttachments),
/* harmony export */   getListOfIssueCommentNotifications: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getListOfIssueCommentNotifications),
/* harmony export */   getListOfIssueLinkedSharedFiles: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.getListOfIssueLinkedSharedFiles),
/* harmony export */   getListOfProjectAdministrators: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getListOfProjectAdministrators),
/* harmony export */   getListOfPullRequestAttachment: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.getListOfPullRequestAttachment),
/* harmony export */   getListOfRecentlyViewedIssues: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getListOfRecentlyViewedIssues),
/* harmony export */   getListOfRecentlyViewedProjects: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getListOfRecentlyViewedProjects),
/* harmony export */   getListOfRecentlyViewedWikis: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getListOfRecentlyViewedWikis),
/* harmony export */   getListOfSharedFiles: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getListOfSharedFiles),
/* harmony export */   getListOfSharedFilesOnWiki: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.getListOfSharedFilesOnWiki),
/* harmony export */   getListOfTeams: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.getListOfTeams),
/* harmony export */   getListOfWebhooks: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_13__.getListOfWebhooks),
/* harmony export */   getListOfWikiAttachments: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.getListOfWikiAttachments),
/* harmony export */   getNotification: () => (/* reexport safe */ _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_5__.getNotification),
/* harmony export */   getNumberOfPullRequestComments: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.getNumberOfPullRequestComments),
/* harmony export */   getNumberOfPullRequests: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.getNumberOfPullRequests),
/* harmony export */   getOwnUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getOwnUser),
/* harmony export */   getPriorityList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getPriorityList),
/* harmony export */   getProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getProject),
/* harmony export */   getProjectDiskUsage: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getProjectDiskUsage),
/* harmony export */   getProjectGroupList: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.getProjectGroupList),
/* harmony export */   getProjectIcon: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getProjectIcon),
/* harmony export */   getProjectList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getProjectList),
/* harmony export */   getProjectRecentUpdates: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getProjectRecentUpdates),
/* harmony export */   getProjectTeamList: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.getProjectTeamList),
/* harmony export */   getProjectUserList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getProjectUserList),
/* harmony export */   getPullRequest: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.getPullRequest),
/* harmony export */   getPullRequestComment: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.getPullRequestComment),
/* harmony export */   getPullRequestList: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.getPullRequestList),
/* harmony export */   getReceivedStarList: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getReceivedStarList),
/* harmony export */   getRecentUpdates: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_8__.getRecentUpdates),
/* harmony export */   getResolutionList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getResolutionList),
/* harmony export */   getSpace: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_8__.getSpace),
/* harmony export */   getSpaceDiskUsage: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_8__.getSpaceDiskUsage),
/* harmony export */   getSpaceLogo: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_8__.getSpaceLogo),
/* harmony export */   getSpaceNotification: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_8__.getSpaceNotification),
/* harmony export */   getStatusList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getStatusList),
/* harmony export */   getStatusListOfProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getStatusListOfProject),
/* harmony export */   getTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.getTeam),
/* harmony export */   getTeamIcon: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.getTeamIcon),
/* harmony export */   getUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getUser),
/* harmony export */   getUserIcon: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getUserIcon),
/* harmony export */   getUserList: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getUserList),
/* harmony export */   getUserRecentUpdates: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.getUserRecentUpdates),
/* harmony export */   getVersionMilestoneList: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.getVersionMilestoneList),
/* harmony export */   getWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.getWatching),
/* harmony export */   getWatchingList: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.getWatchingList),
/* harmony export */   getWebhook: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_13__.getWebhook),
/* harmony export */   getWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.getWikiPage),
/* harmony export */   getWikiPageAttachment: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.getWikiPageAttachment),
/* harmony export */   getWikiPageHistory: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.getWikiPageHistory),
/* harmony export */   getWikiPageList: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.getWikiPageList),
/* harmony export */   getWikiPageStar: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.getWikiPageStar),
/* harmony export */   getWikiPageTagList: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.getWikiPageTagList),
/* harmony export */   linkSharedFilesToIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.linkSharedFilesToIssue),
/* harmony export */   linkSharedFilesToWiki: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.linkSharedFilesToWiki),
/* harmony export */   markWatchingAsRead: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.markWatchingAsRead),
/* harmony export */   params: () => (/* reexport module object */ _params_index__WEBPACK_IMPORTED_MODULE_0__),
/* harmony export */   postAttachmentFile: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_8__.postAttachmentFile),
/* harmony export */   readNotification: () => (/* reexport safe */ _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_5__.readNotification),
/* harmony export */   removeLinkToSharedFileFromIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.removeLinkToSharedFileFromIssue),
/* harmony export */   removeLinkToSharedFileFromWiki: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.removeLinkToSharedFileFromWiki),
/* harmony export */   removeWikiAttachment: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.removeWikiAttachment),
/* harmony export */   resetUnreadNotificationCount: () => (/* reexport safe */ _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_5__.resetUnreadNotificationCount),
/* harmony export */   updateCategory: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.updateCategory),
/* harmony export */   updateCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.updateCustomField),
/* harmony export */   updateGroup: () => (/* reexport safe */ _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__.updateGroup),
/* harmony export */   updateIssue: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.updateIssue),
/* harmony export */   updateIssueComment: () => (/* reexport safe */ _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__.updateIssueComment),
/* harmony export */   updateIssueType: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.updateIssueType),
/* harmony export */   updateListItemForListTypeCustomField: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.updateListItemForListTypeCustomField),
/* harmony export */   updateOrderOfStatus: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.updateOrderOfStatus),
/* harmony export */   updateProject: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.updateProject),
/* harmony export */   updatePullRequest: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.updatePullRequest),
/* harmony export */   updatePullRequestCommentInformation: () => (/* reexport safe */ _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__.updatePullRequestCommentInformation),
/* harmony export */   updateSpaceNotification: () => (/* reexport safe */ _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_8__.updateSpaceNotification),
/* harmony export */   updateStatus: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.updateStatus),
/* harmony export */   updateTeam: () => (/* reexport safe */ _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__.updateTeam),
/* harmony export */   updateUser: () => (/* reexport safe */ _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__.updateUser),
/* harmony export */   updateVersionMilestone: () => (/* reexport safe */ _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__.updateVersionMilestone),
/* harmony export */   updateWatching: () => (/* reexport safe */ _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.updateWatching),
/* harmony export */   updateWebhook: () => (/* reexport safe */ _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_13__.updateWebhook),
/* harmony export */   updateWikiPage: () => (/* reexport safe */ _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__.updateWikiPage)
/* harmony export */ });
/* harmony import */ var _params_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./params/index */ "./src/endpoints/params/index.ts");
/* harmony import */ var _BacklogActivityApi__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BacklogActivityApi */ "./src/endpoints/BacklogActivityApi.ts");
/* harmony import */ var _BacklogGroupApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BacklogGroupApi */ "./src/endpoints/BacklogGroupApi.ts");
/* harmony import */ var _BacklogIssueApi__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BacklogIssueApi */ "./src/endpoints/BacklogIssueApi.ts");
/* harmony import */ var _BacklogLicenseApi__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BacklogLicenseApi */ "./src/endpoints/BacklogLicenseApi.ts");
/* harmony import */ var _BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./BacklogNotificationApi */ "./src/endpoints/BacklogNotificationApi.ts");
/* harmony import */ var _BacklogProjectApi__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./BacklogProjectApi */ "./src/endpoints/BacklogProjectApi.ts");
/* harmony import */ var _BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BacklogRepositoryApi */ "./src/endpoints/BacklogRepositoryApi.ts");
/* harmony import */ var _BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./BacklogSpaceApi */ "./src/endpoints/BacklogSpaceApi.ts");
/* harmony import */ var _BacklogStarApi__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./BacklogStarApi */ "./src/endpoints/BacklogStarApi.ts");
/* harmony import */ var _BacklogTeamApi__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./BacklogTeamApi */ "./src/endpoints/BacklogTeamApi.ts");
/* harmony import */ var _BacklogUserApi__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./BacklogUserApi */ "./src/endpoints/BacklogUserApi.ts");
/* harmony import */ var _BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./BacklogWatchingApi */ "./src/endpoints/BacklogWatchingApi.ts");
/* harmony import */ var _BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./BacklogWebhookApi */ "./src/endpoints/BacklogWebhookApi.ts");
/* harmony import */ var _BacklogWikiApi__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./BacklogWikiApi */ "./src/endpoints/BacklogWikiApi.ts");

















/***/ }),

/***/ "./src/endpoints/params/GetIssueListParamsSubtasking.ts":
/*!**************************************************************!*\
  !*** ./src/endpoints/params/GetIssueListParamsSubtasking.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GET_ISSUE_LIST_PARAMS_SUBTASKING: () => (/* binding */ GET_ISSUE_LIST_PARAMS_SUBTASKING)
/* harmony export */ });
/** Subtasking 親子課題の条件 */
const GET_ISSUE_LIST_PARAMS_SUBTASKING = {
    /** All すべて */
    All: 0,
    /** Exclude Child Issue 子課題以外 */
    ExcludeChildIssue: 1,
    /** Child Issue 子課題 */
    ChildIssue: 2,
    /** Neither Parent Issue nor Child Issue 親課題でも子課題でもない課題 */
    NeitherParentIssueNorChildIssue: 3,
    /** Parent Issue 親課題 */
    ParentIssue: 4,
};


/***/ }),

/***/ "./src/endpoints/params/index.ts":
/*!***************************************!*\
  !*** ./src/endpoints/params/index.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GET_ISSUE_LIST_PARAMS_SUBTASKING: () => (/* reexport safe */ _GetIssueListParamsSubtasking__WEBPACK_IMPORTED_MODULE_0__.GET_ISSUE_LIST_PARAMS_SUBTASKING)
/* harmony export */ });
/* harmony import */ var _GetIssueListParamsSubtasking__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./GetIssueListParamsSubtasking */ "./src/endpoints/params/GetIssueListParamsSubtasking.ts");































































































































/***/ }),

/***/ "./src/entities/activities/index.ts":
/*!******************************************!*\
  !*** ./src/entities/activities/index.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);













/***/ }),

/***/ "./src/entities/changelogs/index.ts":
/*!******************************************!*\
  !*** ./src/entities/changelogs/index.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);




/***/ }),

/***/ "./src/entities/index.ts":
/*!*******************************!*\
  !*** ./src/entities/index.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   activities: () => (/* reexport module object */ _activities__WEBPACK_IMPORTED_MODULE_0__),
/* harmony export */   changelogs: () => (/* reexport module object */ _changelogs__WEBPACK_IMPORTED_MODULE_1__),
/* harmony export */   watchingitems: () => (/* reexport module object */ _watchingitems__WEBPACK_IMPORTED_MODULE_2__)
/* harmony export */ });
/* harmony import */ var _activities__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./activities */ "./src/entities/activities/index.ts");
/* harmony import */ var _changelogs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./changelogs */ "./src/entities/changelogs/index.ts");
/* harmony import */ var _watchingitems__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./watchingitems */ "./src/entities/watchingitems/index.ts");





































































/***/ }),

/***/ "./src/entities/watchingitems/index.ts":
/*!*********************************************!*\
  !*** ./src/entities/watchingitems/index.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);



/***/ }),

/***/ "./src/errors/BacklogApiAbortError.ts":
/*!********************************************!*\
  !*** ./src/errors/BacklogApiAbortError.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiAbortError: () => (/* binding */ BacklogApiAbortError)
/* harmony export */ });
class BacklogApiAbortError extends Error {
    constructor(options) {
        super("BacklogApiAbortError");
        this.url = options.url;
        this.options = options.options;
    }
}


/***/ }),

/***/ "./src/errors/BacklogApiAuthenticationError.ts":
/*!*****************************************************!*\
  !*** ./src/errors/BacklogApiAuthenticationError.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiAuthenticationError: () => (/* binding */ BacklogApiAuthenticationError)
/* harmony export */ });
/* harmony import */ var _BacklogApiError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogApiError */ "./src/errors/BacklogApiError.ts");

class BacklogApiAuthenticationError extends _BacklogApiError__WEBPACK_IMPORTED_MODULE_0__.BacklogApiError {
    constructor(options) {
        var _a;
        super({
            response: options.response,
            error_details: options.error_details,
            message: (_a = options.message) !== null && _a !== void 0 ? _a : "BacklogApiAuthenticationError",
        });
    }
}


/***/ }),

/***/ "./src/errors/BacklogApiAuthenticationInvalidTokenError.ts":
/*!*****************************************************************!*\
  !*** ./src/errors/BacklogApiAuthenticationInvalidTokenError.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiAuthenticationInvalidTokenError: () => (/* binding */ BacklogApiAuthenticationInvalidTokenError)
/* harmony export */ });
/* harmony import */ var _BacklogApiAuthenticationError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogApiAuthenticationError */ "./src/errors/BacklogApiAuthenticationError.ts");

class BacklogApiAuthenticationInvalidTokenError extends _BacklogApiAuthenticationError__WEBPACK_IMPORTED_MODULE_0__.BacklogApiAuthenticationError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiAuthenticationInvalidTokenError",
        });
    }
}


/***/ }),

/***/ "./src/errors/BacklogApiAuthenticationTokenExpiredError.ts":
/*!*****************************************************************!*\
  !*** ./src/errors/BacklogApiAuthenticationTokenExpiredError.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiAuthenticationTokenExpiredError: () => (/* binding */ BacklogApiAuthenticationTokenExpiredError)
/* harmony export */ });
/* harmony import */ var _BacklogApiAuthenticationError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogApiAuthenticationError */ "./src/errors/BacklogApiAuthenticationError.ts");

class BacklogApiAuthenticationTokenExpiredError extends _BacklogApiAuthenticationError__WEBPACK_IMPORTED_MODULE_0__.BacklogApiAuthenticationError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiAuthenticationTokenExpiredError",
        });
    }
}


/***/ }),

/***/ "./src/errors/BacklogApiBaseError.ts":
/*!*******************************************!*\
  !*** ./src/errors/BacklogApiBaseError.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiBaseError: () => (/* binding */ BacklogApiBaseError)
/* harmony export */ });
class BacklogApiBaseError extends Error {
    constructor(options) {
        super(options.message);
        this.options = options;
        this.response = options.response;
    }
}


/***/ }),

/***/ "./src/errors/BacklogApiError.ts":
/*!***************************************!*\
  !*** ./src/errors/BacklogApiError.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiError: () => (/* binding */ BacklogApiError)
/* harmony export */ });
/* harmony import */ var _BacklogApiBaseError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogApiBaseError */ "./src/errors/BacklogApiBaseError.ts");

class BacklogApiError extends _BacklogApiBaseError__WEBPACK_IMPORTED_MODULE_0__.BacklogApiBaseError {
    constructor(options) {
        var _a;
        super({
            response: options.response,
            message: (_a = options.message) !== null && _a !== void 0 ? _a : "BacklogApiError",
        });
        this.error_details = options.error_details;
    }
    getErrors() {
        return this.error_details;
    }
    firstError() {
        return this.error_details[0];
    }
    toString() {
        return this.firstError().toString();
    }
}


/***/ }),

/***/ "./src/errors/BacklogApiErrorDetail.ts":
/*!*********************************************!*\
  !*** ./src/errors/BacklogApiErrorDetail.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiErrorDetail: () => (/* binding */ BacklogApiErrorDetail)
/* harmony export */ });
class BacklogApiErrorDetail {
    constructor(options) {
        this.message = options.message;
        this.code = options.code;
        this.moreInfo = options.moreInfo;
    }
    toString() {
        return `${this.code}:${this.message}:${this.moreInfo}`;
    }
}


/***/ }),

/***/ "./src/errors/BacklogApiTooManyRequestsError.ts":
/*!******************************************************!*\
  !*** ./src/errors/BacklogApiTooManyRequestsError.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiTooManyRequestsError: () => (/* binding */ BacklogApiTooManyRequestsError)
/* harmony export */ });
/* harmony import */ var _BacklogApiError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogApiError */ "./src/errors/BacklogApiError.ts");

class BacklogApiTooManyRequestsError extends _BacklogApiError__WEBPACK_IMPORTED_MODULE_0__.BacklogApiError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiTooManyRequestsError",
        });
    }
}


/***/ }),

/***/ "./src/errors/BacklogApiUnexpectedError.ts":
/*!*************************************************!*\
  !*** ./src/errors/BacklogApiUnexpectedError.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiUnexpectedError: () => (/* binding */ BacklogApiUnexpectedError)
/* harmony export */ });
/* harmony import */ var _BacklogApiBaseError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogApiBaseError */ "./src/errors/BacklogApiBaseError.ts");

class BacklogApiUnexpectedError extends _BacklogApiBaseError__WEBPACK_IMPORTED_MODULE_0__.BacklogApiBaseError {
    constructor(options) {
        super({
            response: options.response,
            message: "BacklogApiUnexpectedError",
        });
    }
}


/***/ }),

/***/ "./src/errors/BacklogAssertionError.ts":
/*!*********************************************!*\
  !*** ./src/errors/BacklogAssertionError.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogAssertionError: () => (/* binding */ BacklogAssertionError)
/* harmony export */ });
class BacklogAssertionError extends Error {
}


/***/ }),

/***/ "./src/errors/index.ts":
/*!*****************************!*\
  !*** ./src/errors/index.ts ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiAbortError: () => (/* reexport safe */ _BacklogApiAbortError__WEBPACK_IMPORTED_MODULE_0__.BacklogApiAbortError),
/* harmony export */   BacklogApiAuthenticationError: () => (/* reexport safe */ _BacklogApiAuthenticationError__WEBPACK_IMPORTED_MODULE_1__.BacklogApiAuthenticationError),
/* harmony export */   BacklogApiAuthenticationInvalidTokenError: () => (/* reexport safe */ _BacklogApiAuthenticationInvalidTokenError__WEBPACK_IMPORTED_MODULE_2__.BacklogApiAuthenticationInvalidTokenError),
/* harmony export */   BacklogApiAuthenticationTokenExpiredError: () => (/* reexport safe */ _BacklogApiAuthenticationTokenExpiredError__WEBPACK_IMPORTED_MODULE_3__.BacklogApiAuthenticationTokenExpiredError),
/* harmony export */   BacklogApiBaseError: () => (/* reexport safe */ _BacklogApiBaseError__WEBPACK_IMPORTED_MODULE_4__.BacklogApiBaseError),
/* harmony export */   BacklogApiError: () => (/* reexport safe */ _BacklogApiError__WEBPACK_IMPORTED_MODULE_5__.BacklogApiError),
/* harmony export */   BacklogApiErrorDetail: () => (/* reexport safe */ _BacklogApiErrorDetail__WEBPACK_IMPORTED_MODULE_6__.BacklogApiErrorDetail),
/* harmony export */   BacklogApiTooManyRequestsError: () => (/* reexport safe */ _BacklogApiTooManyRequestsError__WEBPACK_IMPORTED_MODULE_7__.BacklogApiTooManyRequestsError),
/* harmony export */   BacklogApiUnexpectedError: () => (/* reexport safe */ _BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_8__.BacklogApiUnexpectedError),
/* harmony export */   BacklogAssertionError: () => (/* reexport safe */ _BacklogAssertionError__WEBPACK_IMPORTED_MODULE_9__.BacklogAssertionError)
/* harmony export */ });
/* harmony import */ var _BacklogApiAbortError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogApiAbortError */ "./src/errors/BacklogApiAbortError.ts");
/* harmony import */ var _BacklogApiAuthenticationError__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BacklogApiAuthenticationError */ "./src/errors/BacklogApiAuthenticationError.ts");
/* harmony import */ var _BacklogApiAuthenticationInvalidTokenError__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BacklogApiAuthenticationInvalidTokenError */ "./src/errors/BacklogApiAuthenticationInvalidTokenError.ts");
/* harmony import */ var _BacklogApiAuthenticationTokenExpiredError__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BacklogApiAuthenticationTokenExpiredError */ "./src/errors/BacklogApiAuthenticationTokenExpiredError.ts");
/* harmony import */ var _BacklogApiBaseError__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BacklogApiBaseError */ "./src/errors/BacklogApiBaseError.ts");
/* harmony import */ var _BacklogApiError__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./BacklogApiError */ "./src/errors/BacklogApiError.ts");
/* harmony import */ var _BacklogApiErrorDetail__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./BacklogApiErrorDetail */ "./src/errors/BacklogApiErrorDetail.ts");
/* harmony import */ var _BacklogApiTooManyRequestsError__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BacklogApiTooManyRequestsError */ "./src/errors/BacklogApiTooManyRequestsError.ts");
/* harmony import */ var _BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./BacklogApiUnexpectedError */ "./src/errors/BacklogApiUnexpectedError.ts");
/* harmony import */ var _BacklogAssertionError__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./BacklogAssertionError */ "./src/errors/BacklogAssertionError.ts");













/***/ }),

/***/ "./src/types/ActivityReason.ts":
/*!*************************************!*\
  !*** ./src/types/ActivityReason.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ACTIVITY_REASON: () => (/* binding */ ACTIVITY_REASON)
/* harmony export */ });
const ACTIVITY_REASON = {
    AssignedToIssue: 1,
    IssueCommented: 2,
    IssueCreated: 3,
    IssueUpdated: 4,
    FileAdded: 5,
    ProjectUserAdded: 6,
    Other: 9,
};


/***/ }),

/***/ "./src/types/ActivityTypeId.ts":
/*!*************************************!*\
  !*** ./src/types/ActivityTypeId.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ACTIVITY_TYPE_ID: () => (/* binding */ ACTIVITY_TYPE_ID)
/* harmony export */ });
const ACTIVITY_TYPE_ID = {
    IssueCreated: 1,
    IssueUpdated: 2,
    IssueCommented: 3,
    IssueDeleted: 4,
    WikiCreated: 5,
    WikiUpdated: 6,
    WikiDeleted: 7,
    FileAdded: 8,
    FileUpdated: 9,
    FileDeleted: 10,
    SVNCommitted: 11,
    GitPushed: 12,
    GitRepositoryCreated: 13,
    IssueMultiUpdated: 14,
    ProjectUserAdded: 15,
    ProjectUserDeleted: 16,
    CommentNotificationAdded: 17,
    PullRequestAdded: 18,
    PullRequestUpdated: 19,
    CommentAddedonPullRequest: 20,
    PullRequestDeleted: 21,
    MilestoneCreated: 22,
    MilestoneUpdated: 23,
    MilestoneDeleted: 24,
    ProjectGroupAdded: 25,
    ProjectGroupDeleted: 26,
};


/***/ }),

/***/ "./src/types/BacklogApiErrorCode.ts":
/*!******************************************!*\
  !*** ./src/types/BacklogApiErrorCode.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BACKLOG_API_ERROR_CODE: () => (/* binding */ BACKLOG_API_ERROR_CODE)
/* harmony export */ });
const BACKLOG_API_ERROR_CODE = {
    InternalError: 1,
    LicenceError: 2,
    LicenceExpiredError: 3,
    AccessDeniedError: 4,
    UnauthorizedOperationError: 5,
    NoResourceError: 6,
    InvalidRequestError: 7,
    SpaceOverCapacityError: 8,
    ResourceOverflowError: 9,
    TooLargeFileError: 10,
    AuthenticationError: 11,
    RequiredMFAError: 12,
    TooManyRequestsError: 13,
};


/***/ }),

/***/ "./src/types/ExternalFileLinkServiceType.ts":
/*!**************************************************!*\
  !*** ./src/types/ExternalFileLinkServiceType.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EXTERNAL_FILE_LINK_SERVICE_TYPE: () => (/* binding */ EXTERNAL_FILE_LINK_SERVICE_TYPE)
/* harmony export */ });
const EXTERNAL_FILE_LINK_SERVICE_TYPE = {
    box: "box",
    GoogleDrive: "google-drive",
    Dropbox: "dropbox",
    OneDrive: "onedrive",
    Others: "others",
    Undef: null,
};


/***/ }),

/***/ "./src/types/index.ts":
/*!****************************!*\
  !*** ./src/types/index.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ACTIVITY_REASON: () => (/* reexport safe */ _ActivityReason__WEBPACK_IMPORTED_MODULE_0__.ACTIVITY_REASON),
/* harmony export */   ACTIVITY_TYPE_ID: () => (/* reexport safe */ _ActivityTypeId__WEBPACK_IMPORTED_MODULE_1__.ACTIVITY_TYPE_ID),
/* harmony export */   BACKLOG_API_ERROR_CODE: () => (/* reexport safe */ _BacklogApiErrorCode__WEBPACK_IMPORTED_MODULE_2__.BACKLOG_API_ERROR_CODE),
/* harmony export */   EXTERNAL_FILE_LINK_SERVICE_TYPE: () => (/* reexport safe */ _ExternalFileLinkServiceType__WEBPACK_IMPORTED_MODULE_3__.EXTERNAL_FILE_LINK_SERVICE_TYPE),
/* harmony export */   LANGUAGE: () => (/* reexport safe */ _index__WEBPACK_IMPORTED_MODULE_4__.LANGUAGE),
/* harmony export */   PULL_REQUEST_STATUS_TYPE: () => (/* reexport safe */ _index__WEBPACK_IMPORTED_MODULE_4__.PULL_REQUEST_STATUS_TYPE),
/* harmony export */   ROLE_TYPE: () => (/* reexport safe */ _index__WEBPACK_IMPORTED_MODULE_4__.ROLE_TYPE),
/* harmony export */   TEXT_FORMATTING_RULE: () => (/* reexport safe */ _index__WEBPACK_IMPORTED_MODULE_4__.TEXT_FORMATTING_RULE),
/* harmony export */   USER_ACTIVITY_TYPE_ID: () => (/* reexport safe */ _index__WEBPACK_IMPORTED_MODULE_4__.USER_ACTIVITY_TYPE_ID)
/* harmony export */ });
/* harmony import */ var _ActivityReason__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ActivityReason */ "./src/types/ActivityReason.ts");
/* harmony import */ var _ActivityTypeId__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ActivityTypeId */ "./src/types/ActivityTypeId.ts");
/* harmony import */ var _BacklogApiErrorCode__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BacklogApiErrorCode */ "./src/types/BacklogApiErrorCode.ts");
/* harmony import */ var _ExternalFileLinkServiceType__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ExternalFileLinkServiceType */ "./src/types/ExternalFileLinkServiceType.ts");
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./index */ "./src/types/index.ts");





















/***/ }),

/***/ "./src/utils/BacklogHttpFetcher.ts":
/*!*****************************************!*\
  !*** ./src/utils/BacklogHttpFetcher.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogHttpFetcher: () => (/* binding */ BacklogHttpFetcher)
/* harmony export */ });
/* harmony import */ var _BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogUtil */ "./src/utils/BacklogUtil.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

class BacklogHttpFetcher {
    fetch(url, options) {
        return __awaiter(this, void 0, void 0, function* () {
            (0,_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(url);
            (0,_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
            const fetch_response = yield fetch(url, options);
            const response = (0,_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogHttpResponse", {
                response: fetch_response,
            });
            (0,_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(response);
            return response;
        });
    }
}


/***/ }),

/***/ "./src/utils/BacklogService.ts":
/*!*************************************!*\
  !*** ./src/utils/BacklogService.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initBacklogService: () => (/* binding */ initBacklogService)
/* harmony export */ });
/* harmony import */ var _api_BacklogAuthRequestResolver__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/BacklogAuthRequestResolver */ "./src/api/BacklogAuthRequestResolver.ts");
/* harmony import */ var _api_BacklogHttpResponse__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/BacklogHttpResponse */ "./src/api/BacklogHttpResponse.ts");
/* harmony import */ var _api_BacklogRequest__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../api/BacklogRequest */ "./src/api/BacklogRequest.ts");
/* harmony import */ var _BacklogHttpFetcher__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogHttpFetcher */ "./src/utils/BacklogHttpFetcher.ts");
/* harmony import */ var _BacklogUtil__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BacklogUtil */ "./src/utils/BacklogUtil.ts");





function initBacklogService(container) {
    bind(container, "BacklogHttpFetcher", _BacklogHttpFetcher__WEBPACK_IMPORTED_MODULE_0__.BacklogHttpFetcher);
    bind(container, "BacklogHttpResponse", _api_BacklogHttpResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogHttpResponse);
    bind(container, "BacklogRequestResolver", _api_BacklogAuthRequestResolver__WEBPACK_IMPORTED_MODULE_2__.BacklogAuthRequestResolver);
    bind(container, "BacklogRequest", _api_BacklogRequest__WEBPACK_IMPORTED_MODULE_3__.BacklogRequest, {
        // request_resolver: () => container.resolve("BacklogRequestResolver"),
        fetcher: () => (0,_BacklogUtil__WEBPACK_IMPORTED_MODULE_4__.resolveBacklogContainer)("BacklogHttpFetcher"),
    });
}
function bind(container, className, classRef, dependencies) {
    container.bind(className, classRef, dependencies);
}


/***/ }),

/***/ "./src/utils/BacklogUtil.ts":
/*!**********************************!*\
  !*** ./src/utils/BacklogUtil.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   assert: () => (/* binding */ assert),
/* harmony export */   bindBacklogContainer: () => (/* binding */ bindBacklogContainer),
/* harmony export */   cloneHeader: () => (/* binding */ cloneHeader),
/* harmony export */   createURLSearchParams: () => (/* binding */ createURLSearchParams),
/* harmony export */   joinUrlPath: () => (/* binding */ joinUrlPath),
/* harmony export */   parseHttpContentType: () => (/* binding */ parseHttpContentType),
/* harmony export */   parseHttpWWWAuthenticate: () => (/* binding */ parseHttpWWWAuthenticate),
/* harmony export */   resolveBacklogContainer: () => (/* binding */ resolveBacklogContainer)
/* harmony export */ });
/* harmony import */ var _errors_BacklogAssertionError__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../errors/BacklogAssertionError */ "./src/errors/BacklogAssertionError.ts");
/* harmony import */ var _di_BacklogInstantiation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./di/BacklogInstantiation */ "./src/utils/di/BacklogInstantiation.ts");


/**
 * join url path
 * @param pathnames url path
 * @returns path
 */
function joinUrlPath(...pathnames) {
    // normalize slash
    const path = pathnames
        .map((v) => v.replace(/(^\/)|(\/$)/g, ""))
        .filter((v) => 0 < v.length)
        .join("/");
    return `/${path}`;
}
function parseHttpWWWAuthenticate(http_www_authenticate_header) {
    var _a, _b;
    const pattern = /^\s*([^\s+]+)(\s+.+)?$/;
    const match = (http_www_authenticate_header || "").match(pattern);
    if (!match) {
        return {
            scheme: "",
            params: new Map(),
        };
    }
    const scheme = match[1];
    const params_string = ((_a = match[2]) === null || _a === void 0 ? void 0 : _a.trim()) || "";
    const params_pattern = /([^\s+=,]+)(?:\=("[^"]*"|[^\s+=,]*))?/g;
    const params = new Map();
    let lastIndex = -1;
    while (true) {
        const param_match = params_pattern.exec(params_string);
        if (param_match === null || lastIndex === params_pattern.lastIndex) {
            break;
        }
        lastIndex = params_pattern.lastIndex;
        params.set(param_match[1], (_b = param_match[2]) !== null && _b !== void 0 ? _b : "");
    }
    return {
        scheme: scheme,
        params: params,
    };
}
function parseHttpContentType(http_content_type_header) {
    const pattern = /^([^;]+)(?:;\s*(.*))?$/;
    const match = (http_content_type_header || "").match(pattern);
    if (!match) {
        return {
            mediaType: "",
            params: new Map(),
        };
    }
    const mediaType = match[1].trim();
    const params_string = match[2] ? match[2].trim() : "";
    const params_pattern = /(\w+)=([^;]+)/g;
    const params = new Map();
    while (true) {
        const param_match = params_pattern.exec(params_string);
        if (param_match === null) {
            break;
        }
        params.set(param_match[1].trim(), param_match[2].trim());
    }
    return {
        mediaType: mediaType,
        params: params,
    };
}
function createURLSearchParams(condition, exclude) {
    const param = new URLSearchParams();
    const exclude_prop = exclude !== null && exclude !== void 0 ? exclude : [];
    Object.keys(condition).forEach((key, _) => {
        if (!exclude_prop.includes(key)) {
            const value = condition[key];
            if (Array.isArray(value)) {
                value.forEach((item, _) => param.append(`${key}[]`, item));
            }
            else if (value !== undefined) {
                param.append(key, String(value));
            }
        }
    });
    return param;
}
function cloneHeader(headers) {
    if (!headers) {
        return new Headers();
    }
    if (headers instanceof Headers) {
        return new Headers(Array.from(headers.entries()));
    }
    return new Headers(headers);
}
const resolveBacklogContainer = (className, dependencies) => {
    return (0,_di_BacklogInstantiation__WEBPACK_IMPORTED_MODULE_0__.resolve)(className, dependencies);
};
function bindBacklogContainer(className, classRef, dependencies) {
    (0,_di_BacklogInstantiation__WEBPACK_IMPORTED_MODULE_0__.bind)(className, classRef, dependencies);
}
function assert(condition) {
    if (!condition) {
        throw new _errors_BacklogAssertionError__WEBPACK_IMPORTED_MODULE_1__.BacklogAssertionError();
    }
}
// export function isBrowser(){
// 	return ![typeof window, typeof document].includes('undefined');
// }
// export function mergeHeader(
// 	...headers: (Headers | [string, string][] | undefined)[]
// ): Headers {
// 	const header = new Headers();
// 	headers.forEach((h, _) => {
// 		if (!h) {
// 			return;
// 		}
// 		let list: [string, string][] = [];
// 		if (h instanceof Headers) {
// 			list = Array.from(h.entries());
// 		} else {
// 			list = h;
// 		}
// 		list.forEach((v, _) => {
// 			header.append(v[0], v[1]);
// 		});
// 	});
// 	return header;
// }


/***/ }),

/***/ "./src/utils/di/BacklogDIContainer.ts":
/*!********************************************!*\
  !*** ./src/utils/di/BacklogDIContainer.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createContainer: () => (/* binding */ createContainer)
/* harmony export */ });
function createContainer() {
    return new BacklogContainer();
}
class BacklogContainer {
    constructor() {
        this.classMap = new Map();
    }
    bind(className, classRef, dependencies) {
        const dep = dependencies !== null && dependencies !== void 0 ? dependencies : {};
        this.classMap.set(className, { classRef, dependencies: dep });
    }
    resolve(className, overrides) {
        const classInfo = this.classMap.get(className);
        if (!classInfo) {
            throw new Error(`Class ${className} not found`);
        }
        const opt = overrides !== null && overrides !== void 0 ? overrides : {};
        const { classRef, dependencies } = classInfo;
        const resolved_dependencies = Object.keys(dependencies)
            .filter((k) => !Object.keys(opt).includes(k))
            .map((k) => {
            const dep = dependencies[k];
            return [k, dep()];
        });
        const options = Object.assign({}, Object.fromEntries(resolved_dependencies), opt);
        return new classRef(options);
    }
}


/***/ }),

/***/ "./src/utils/di/BacklogInstantiation.ts":
/*!**********************************************!*\
  !*** ./src/utils/di/BacklogInstantiation.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bind: () => (/* binding */ bind),
/* harmony export */   resolve: () => (/* binding */ resolve)
/* harmony export */ });
/* harmony import */ var _BacklogService__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../BacklogService */ "./src/utils/BacklogService.ts");
/* harmony import */ var _BacklogDIContainer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogDIContainer */ "./src/utils/di/BacklogDIContainer.ts");


const config = {
    container: undefined,
};
function getContainerInstance() {
    if (!config.container) {
        config.container = (0,_BacklogDIContainer__WEBPACK_IMPORTED_MODULE_0__.createContainer)();
        (0,_BacklogService__WEBPACK_IMPORTED_MODULE_1__.initBacklogService)(config.container);
    }
    return config.container;
}
function resolve(className, dependencies) {
    return getContainerInstance().resolve(className, dependencies);
}
function bind(className, classRef, dependencies) {
    getContainerInstance().bind(className, classRef, dependencies);
}


/***/ }),

/***/ "./src/utils/index.ts":
/*!****************************!*\
  !*** ./src/utils/index.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bindBacklogContainer: () => (/* reexport safe */ _BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.bindBacklogContainer),
/* harmony export */   resolveBacklogContainer: () => (/* reexport safe */ _BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)
/* harmony export */ });
/* harmony import */ var _BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogUtil */ "./src/utils/BacklogUtil.ts");



/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiClient: () => (/* reexport safe */ _BacklogApiClient__WEBPACK_IMPORTED_MODULE_7__.BacklogApiClient),
/* harmony export */   BacklogConfig: () => (/* reexport safe */ _BacklogConfig__WEBPACK_IMPORTED_MODULE_6__.BacklogConfig),
/* harmony export */   addCategory: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addCategory),
/* harmony export */   addCustomField: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addCustomField),
/* harmony export */   addGroup: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addGroup),
/* harmony export */   addIssue: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addIssue),
/* harmony export */   addIssueComment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addIssueComment),
/* harmony export */   addIssueType: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addIssueType),
/* harmony export */   addIssuecommentNotification: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addIssuecommentNotification),
/* harmony export */   addListItemForListTypeCustomField: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addListItemForListTypeCustomField),
/* harmony export */   addProject: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addProject),
/* harmony export */   addProjectAdministrator: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addProjectAdministrator),
/* harmony export */   addProjectGroup: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addProjectGroup),
/* harmony export */   addProjectTeam: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addProjectTeam),
/* harmony export */   addProjectUser: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addProjectUser),
/* harmony export */   addPullRequest: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addPullRequest),
/* harmony export */   addPullRequestComment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addPullRequestComment),
/* harmony export */   addRecentlyViewedIssue: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addRecentlyViewedIssue),
/* harmony export */   addRecentlyViewedWiki: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addRecentlyViewedWiki),
/* harmony export */   addStar: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addStar),
/* harmony export */   addStatus: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addStatus),
/* harmony export */   addTeam: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addTeam),
/* harmony export */   addUser: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addUser),
/* harmony export */   addVersionMilestone: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addVersionMilestone),
/* harmony export */   addWatching: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addWatching),
/* harmony export */   addWebhook: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addWebhook),
/* harmony export */   addWikiPage: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.addWikiPage),
/* harmony export */   attachFileToWiki: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.attachFileToWiki),
/* harmony export */   contracts: () => (/* reexport module object */ _contracts_index__WEBPACK_IMPORTED_MODULE_4__),
/* harmony export */   countIssue: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.countIssue),
/* harmony export */   countIssueComment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.countIssueComment),
/* harmony export */   countNotification: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.countNotification),
/* harmony export */   countUserReceivedStars: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.countUserReceivedStars),
/* harmony export */   countWatching: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.countWatching),
/* harmony export */   countWikiPage: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.countWikiPage),
/* harmony export */   deleteCategory: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteCategory),
/* harmony export */   deleteCustomField: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteCustomField),
/* harmony export */   deleteGroup: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteGroup),
/* harmony export */   deleteIssue: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteIssue),
/* harmony export */   deleteIssueAttachment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteIssueAttachment),
/* harmony export */   deleteIssueComment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteIssueComment),
/* harmony export */   deleteIssueType: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteIssueType),
/* harmony export */   deleteListItemForListTypeCustomField: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteListItemForListTypeCustomField),
/* harmony export */   deleteProject: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteProject),
/* harmony export */   deleteProjectAdministrator: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteProjectAdministrator),
/* harmony export */   deleteProjectGroup: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteProjectGroup),
/* harmony export */   deleteProjectTeam: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteProjectTeam),
/* harmony export */   deleteProjectUser: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteProjectUser),
/* harmony export */   deletePullRequestAttachments: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deletePullRequestAttachments),
/* harmony export */   deleteStatus: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteStatus),
/* harmony export */   deleteTeam: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteTeam),
/* harmony export */   deleteUser: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteUser),
/* harmony export */   deleteVersion: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteVersion),
/* harmony export */   deleteWatching: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteWatching),
/* harmony export */   deleteWebhook: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteWebhook),
/* harmony export */   deleteWikiPage: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.deleteWikiPage),
/* harmony export */   downloadPullRequestAttachment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.downloadPullRequestAttachment),
/* harmony export */   endpoints: () => (/* reexport module object */ _endpoints_indexnedted__WEBPACK_IMPORTED_MODULE_0__),
/* harmony export */   entities: () => (/* reexport module object */ _entities_index__WEBPACK_IMPORTED_MODULE_1__),
/* harmony export */   errors: () => (/* reexport module object */ _errors_index__WEBPACK_IMPORTED_MODULE_2__),
/* harmony export */   getActivity: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getActivity),
/* harmony export */   getCategoryList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getCategoryList),
/* harmony export */   getCustomFieldList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getCustomFieldList),
/* harmony export */   getFile: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getFile),
/* harmony export */   getGitRepository: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getGitRepository),
/* harmony export */   getGroup: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getGroup),
/* harmony export */   getGroupIcon: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getGroupIcon),
/* harmony export */   getIssue: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getIssue),
/* harmony export */   getIssueAttachment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getIssueAttachment),
/* harmony export */   getIssueComment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getIssueComment),
/* harmony export */   getIssueCommentList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getIssueCommentList),
/* harmony export */   getIssueList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getIssueList),
/* harmony export */   getIssueParticipantList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getIssueParticipantList),
/* harmony export */   getIssueTypeList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getIssueTypeList),
/* harmony export */   getLicence: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getLicence),
/* harmony export */   getListOfGitRepositories: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfGitRepositories),
/* harmony export */   getListOfGroups: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfGroups),
/* harmony export */   getListOfIssueAttachments: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfIssueAttachments),
/* harmony export */   getListOfIssueCommentNotifications: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfIssueCommentNotifications),
/* harmony export */   getListOfIssueLinkedSharedFiles: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfIssueLinkedSharedFiles),
/* harmony export */   getListOfProjectAdministrators: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfProjectAdministrators),
/* harmony export */   getListOfPullRequestAttachment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfPullRequestAttachment),
/* harmony export */   getListOfRecentlyViewedIssues: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfRecentlyViewedIssues),
/* harmony export */   getListOfRecentlyViewedProjects: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfRecentlyViewedProjects),
/* harmony export */   getListOfRecentlyViewedWikis: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfRecentlyViewedWikis),
/* harmony export */   getListOfSharedFiles: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfSharedFiles),
/* harmony export */   getListOfSharedFilesOnWiki: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfSharedFilesOnWiki),
/* harmony export */   getListOfTeams: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfTeams),
/* harmony export */   getListOfWebhooks: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfWebhooks),
/* harmony export */   getListOfWikiAttachments: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getListOfWikiAttachments),
/* harmony export */   getNotification: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getNotification),
/* harmony export */   getNumberOfPullRequestComments: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getNumberOfPullRequestComments),
/* harmony export */   getNumberOfPullRequests: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getNumberOfPullRequests),
/* harmony export */   getOwnUser: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getOwnUser),
/* harmony export */   getPriorityList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getPriorityList),
/* harmony export */   getProject: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getProject),
/* harmony export */   getProjectDiskUsage: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getProjectDiskUsage),
/* harmony export */   getProjectGroupList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getProjectGroupList),
/* harmony export */   getProjectIcon: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getProjectIcon),
/* harmony export */   getProjectList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getProjectList),
/* harmony export */   getProjectRecentUpdates: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getProjectRecentUpdates),
/* harmony export */   getProjectTeamList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getProjectTeamList),
/* harmony export */   getProjectUserList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getProjectUserList),
/* harmony export */   getPullRequest: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getPullRequest),
/* harmony export */   getPullRequestComment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getPullRequestComment),
/* harmony export */   getPullRequestList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getPullRequestList),
/* harmony export */   getReceivedStarList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getReceivedStarList),
/* harmony export */   getRecentUpdates: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getRecentUpdates),
/* harmony export */   getResolutionList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getResolutionList),
/* harmony export */   getSpace: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getSpace),
/* harmony export */   getSpaceDiskUsage: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getSpaceDiskUsage),
/* harmony export */   getSpaceLogo: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getSpaceLogo),
/* harmony export */   getSpaceNotification: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getSpaceNotification),
/* harmony export */   getStatusList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getStatusList),
/* harmony export */   getStatusListOfProject: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getStatusListOfProject),
/* harmony export */   getTeam: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getTeam),
/* harmony export */   getTeamIcon: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getTeamIcon),
/* harmony export */   getUser: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getUser),
/* harmony export */   getUserIcon: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getUserIcon),
/* harmony export */   getUserList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getUserList),
/* harmony export */   getUserRecentUpdates: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getUserRecentUpdates),
/* harmony export */   getVersionMilestoneList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getVersionMilestoneList),
/* harmony export */   getWatching: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWatching),
/* harmony export */   getWatchingList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWatchingList),
/* harmony export */   getWebhook: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWebhook),
/* harmony export */   getWikiPage: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWikiPage),
/* harmony export */   getWikiPageAttachment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWikiPageAttachment),
/* harmony export */   getWikiPageHistory: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWikiPageHistory),
/* harmony export */   getWikiPageList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWikiPageList),
/* harmony export */   getWikiPageStar: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWikiPageStar),
/* harmony export */   getWikiPageTagList: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.getWikiPageTagList),
/* harmony export */   linkSharedFilesToIssue: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.linkSharedFilesToIssue),
/* harmony export */   linkSharedFilesToWiki: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.linkSharedFilesToWiki),
/* harmony export */   markWatchingAsRead: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.markWatchingAsRead),
/* harmony export */   postAttachmentFile: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.postAttachmentFile),
/* harmony export */   readNotification: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.readNotification),
/* harmony export */   removeLinkToSharedFileFromIssue: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.removeLinkToSharedFileFromIssue),
/* harmony export */   removeLinkToSharedFileFromWiki: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.removeLinkToSharedFileFromWiki),
/* harmony export */   removeWikiAttachment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.removeWikiAttachment),
/* harmony export */   resetUnreadNotificationCount: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.resetUnreadNotificationCount),
/* harmony export */   types: () => (/* reexport module object */ _types_index__WEBPACK_IMPORTED_MODULE_3__),
/* harmony export */   updateCategory: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateCategory),
/* harmony export */   updateCustomField: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateCustomField),
/* harmony export */   updateGroup: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateGroup),
/* harmony export */   updateIssue: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateIssue),
/* harmony export */   updateIssueComment: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateIssueComment),
/* harmony export */   updateIssueType: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateIssueType),
/* harmony export */   updateListItemForListTypeCustomField: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateListItemForListTypeCustomField),
/* harmony export */   updateOrderOfStatus: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateOrderOfStatus),
/* harmony export */   updateProject: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateProject),
/* harmony export */   updatePullRequest: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updatePullRequest),
/* harmony export */   updatePullRequestCommentInformation: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updatePullRequestCommentInformation),
/* harmony export */   updateSpaceNotification: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateSpaceNotification),
/* harmony export */   updateStatus: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateStatus),
/* harmony export */   updateTeam: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateTeam),
/* harmony export */   updateUser: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateUser),
/* harmony export */   updateVersionMilestone: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateVersionMilestone),
/* harmony export */   updateWatching: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateWatching),
/* harmony export */   updateWebhook: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateWebhook),
/* harmony export */   updateWikiPage: () => (/* reexport safe */ _endpoints_index__WEBPACK_IMPORTED_MODULE_8__.updateWikiPage),
/* harmony export */   utils: () => (/* reexport module object */ _utils_index__WEBPACK_IMPORTED_MODULE_5__)
/* harmony export */ });
/* harmony import */ var _endpoints_indexnedted__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./endpoints/indexnedted */ "./src/endpoints/indexnedted.ts");
/* harmony import */ var _entities_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./entities/index */ "./src/entities/index.ts");
/* harmony import */ var _errors_index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./errors/index */ "./src/errors/index.ts");
/* harmony import */ var _types_index__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./types/index */ "./src/types/index.ts");
/* harmony import */ var _contracts_index__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./contracts/index */ "./src/contracts/index.ts");
/* harmony import */ var _utils_index__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils/index */ "./src/utils/index.ts");
/* harmony import */ var _BacklogConfig__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./BacklogConfig */ "./src/BacklogConfig.ts");
/* harmony import */ var _BacklogApiClient__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BacklogApiClient */ "./src/BacklogApiClient.ts");
/* harmony import */ var _endpoints_index__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./endpoints/index */ "./src/endpoints/index.ts");










/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=backlog-client-ts.js.map