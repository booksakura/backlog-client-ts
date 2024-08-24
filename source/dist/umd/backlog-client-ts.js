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
/* harmony import */ var _endpoints_BacklogActivityApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./endpoints/BacklogActivityApi */ "./src/endpoints/BacklogActivityApi.ts");
/* harmony import */ var _endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./endpoints/BacklogGroupApi */ "./src/endpoints/BacklogGroupApi.ts");
/* harmony import */ var _endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./endpoints/BacklogIssueApi */ "./src/endpoints/BacklogIssueApi.ts");
/* harmony import */ var _endpoints_BacklogLicenseApi__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./endpoints/BacklogLicenseApi */ "./src/endpoints/BacklogLicenseApi.ts");
/* harmony import */ var _endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./endpoints/BacklogNotificationApi */ "./src/endpoints/BacklogNotificationApi.ts");
/* harmony import */ var _endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./endpoints/BacklogProjectApi */ "./src/endpoints/BacklogProjectApi.ts");
/* harmony import */ var _endpoints_BacklogRateLimitApi__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./endpoints/BacklogRateLimitApi */ "./src/endpoints/BacklogRateLimitApi.ts");
/* harmony import */ var _endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./endpoints/BacklogRepositoryApi */ "./src/endpoints/BacklogRepositoryApi.ts");
/* harmony import */ var _endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./endpoints/BacklogSpaceApi */ "./src/endpoints/BacklogSpaceApi.ts");
/* harmony import */ var _endpoints_BacklogStarApi__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./endpoints/BacklogStarApi */ "./src/endpoints/BacklogStarApi.ts");
/* harmony import */ var _endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./endpoints/BacklogTeamApi */ "./src/endpoints/BacklogTeamApi.ts");
/* harmony import */ var _endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./endpoints/BacklogUserApi */ "./src/endpoints/BacklogUserApi.ts");
/* harmony import */ var _endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./endpoints/BacklogWatchingApi */ "./src/endpoints/BacklogWatchingApi.ts");
/* harmony import */ var _endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./endpoints/BacklogWebhookApi */ "./src/endpoints/BacklogWebhookApi.ts");
/* harmony import */ var _endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./endpoints/BacklogWikiApi */ "./src/endpoints/BacklogWikiApi.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


















class BacklogApiClient {
    constructor(options) {
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
        this.config = options.config;
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.loadBacklogMetadata)();
    }
    getSpace(context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_1__.getSpace)(context);
    }
    getRecentUpdates(params, context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_1__.getRecentUpdates)(params, context);
    }
    getActivity(params, context) {
        return this.currying(_endpoints_BacklogActivityApi__WEBPACK_IMPORTED_MODULE_2__.getActivity)(params, context);
    }
    getSpaceLogo(context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_1__.getSpaceLogo)(context);
    }
    getSpaceNotification(context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_1__.getSpaceNotification)(context);
    }
    updateSpaceNotification(params, context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_1__.updateSpaceNotification)(params, context);
    }
    getSpaceDiskUsage(context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_1__.getSpaceDiskUsage)(context);
    }
    postAttachmentFile(params, context) {
        return this.currying(_endpoints_BacklogSpaceApi__WEBPACK_IMPORTED_MODULE_1__.postAttachmentFile)(params, context);
    }
    getUserList(context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getUserList)(context);
    }
    getUser(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getUser)(params, context);
    }
    addUser(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.addUser)(params, context);
    }
    updateUser(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.updateUser)(params, context);
    }
    deleteUser(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.deleteUser)(params, context);
    }
    getOwnUser(context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getOwnUser)(context);
    }
    getUserIcon(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getUserIcon)(params, context);
    }
    getUserRecentUpdates(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getUserRecentUpdates)(params, context);
    }
    getReceivedStarList(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getReceivedStarList)(params, context);
    }
    countUserReceivedStars(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.countUserReceivedStars)(params, context);
    }
    getListOfRecentlyViewedIssues(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getListOfRecentlyViewedIssues)(params, context);
    }
    addRecentlyViewedIssue(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.addRecentlyViewedIssue)(params, context);
    }
    getListOfRecentlyViewedProjects(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getListOfRecentlyViewedProjects)(params, context);
    }
    getListOfRecentlyViewedWikis(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.getListOfRecentlyViewedWikis)(params, context);
    }
    addRecentlyViewedWiki(params, context) {
        return this.currying(_endpoints_BacklogUserApi__WEBPACK_IMPORTED_MODULE_3__.addRecentlyViewedWiki)(params, context);
    }
    /** @deprecated */
    getListOfGroups(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.getListOfGroups)(params, context);
    }
    /** @deprecated */
    addGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.addGroup)(params, context);
    }
    /** @deprecated */
    getGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.getGroup)(params, context);
    }
    /** @deprecated */
    updateGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.updateGroup)(params, context);
    }
    /** @deprecated */
    deleteGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.deleteGroup)(params, context);
    }
    /** @deprecated */
    getStatusList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getStatusList)(params, context);
    }
    getStatusListOfProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getStatusListOfProject)(params, context);
    }
    getPriorityList(context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getPriorityList)(context);
    }
    getResolutionList(context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getResolutionList)(context);
    }
    getProjectList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectList)(params, context);
    }
    addProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addProject)(params, context);
    }
    getProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProject)(params, context);
    }
    updateProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateProject)(params, context);
    }
    deleteProject(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteProject)(params, context);
    }
    getProjectIcon(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectIcon)(params, context);
    }
    getProjectRecentUpdates(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectRecentUpdates)(params, context);
    }
    addProjectUser(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addProjectUser)(params, context);
    }
    getProjectUserList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectUserList)(params, context);
    }
    deleteProjectUser(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteProjectUser)(params, context);
    }
    addProjectAdministrator(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addProjectAdministrator)(params, context);
    }
    getListOfProjectAdministrators(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getListOfProjectAdministrators)(params, context);
    }
    deleteProjectAdministrator(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteProjectAdministrator)(params, context);
    }
    addStatus(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addStatus)(params, context);
    }
    updateStatus(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateStatus)(params, context);
    }
    deleteStatus(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteStatus)(params, context);
    }
    updateOrderOfStatus(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateOrderOfStatus)(params, context);
    }
    getIssueTypeList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getIssueTypeList)(params, context);
    }
    addIssueType(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addIssueType)(params, context);
    }
    updateIssueType(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateIssueType)(params, context);
    }
    deleteIssueType(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteIssueType)(params, context);
    }
    getCategoryList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getCategoryList)(params, context);
    }
    addCategory(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addCategory)(params, context);
    }
    updateCategory(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateCategory)(params, context);
    }
    deleteCategory(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteCategory)(params, context);
    }
    getVersionMilestoneList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getVersionMilestoneList)(params, context);
    }
    addVersionMilestone(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addVersionMilestone)(params, context);
    }
    updateVersionMilestone(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateVersionMilestone)(params, context);
    }
    deleteVersion(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteVersion)(params, context);
    }
    getCustomFieldList(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getCustomFieldList)(params, context);
    }
    addCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addCustomField)(params, context);
    }
    updateCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateCustomField)(params, context);
    }
    deleteCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteCustomField)(params, context);
    }
    addListItemForListTypeCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.addListItemForListTypeCustomField)(params, context);
    }
    updateListItemForListTypeCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.updateListItemForListTypeCustomField)(params, context);
    }
    deleteListItemForListTypeCustomField(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.deleteListItemForListTypeCustomField)(params, context);
    }
    getListOfSharedFiles(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getListOfSharedFiles)(params, context);
    }
    getFile(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getFile)(params, context);
    }
    getProjectDiskUsage(params, context) {
        return this.currying(_endpoints_BacklogProjectApi__WEBPACK_IMPORTED_MODULE_5__.getProjectDiskUsage)(params, context);
    }
    getListOfWebhooks(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_6__.getListOfWebhooks)(params, context);
    }
    addWebhook(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_6__.addWebhook)(params, context);
    }
    getWebhook(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_6__.getWebhook)(params, context);
    }
    updateWebhook(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_6__.updateWebhook)(params, context);
    }
    deleteWebhook(params, context) {
        return this.currying(_endpoints_BacklogWebhookApi__WEBPACK_IMPORTED_MODULE_6__.deleteWebhook)(params, context);
    }
    getIssueList(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getIssueList)(params, context);
    }
    countIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.countIssue)(params, context);
    }
    addIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.addIssue)(params, context);
    }
    getIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getIssue)(params, context);
    }
    updateIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.updateIssue)(params, context);
    }
    deleteIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.deleteIssue)(params, context);
    }
    getIssueCommentList(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getIssueCommentList)(params, context);
    }
    addIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.addIssueComment)(params, context);
    }
    countIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.countIssueComment)(params, context);
    }
    getIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getIssueComment)(params, context);
    }
    deleteIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.deleteIssueComment)(params, context);
    }
    updateIssueComment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.updateIssueComment)(params, context);
    }
    getListOfIssueCommentNotifications(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getListOfIssueCommentNotifications)(params, context);
    }
    addIssuecommentNotification(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.addIssuecommentNotification)(params, context);
    }
    getListOfIssueAttachments(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getListOfIssueAttachments)(params, context);
    }
    getIssueAttachment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getIssueAttachment)(params, context);
    }
    deleteIssueAttachment(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.deleteIssueAttachment)(params, context);
    }
    getIssueParticipantList(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getIssueParticipantList)(params, context);
    }
    getListOfIssueLinkedSharedFiles(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.getListOfIssueLinkedSharedFiles)(params, context);
    }
    linkSharedFilesToIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.linkSharedFilesToIssue)(params, context);
    }
    removeLinkToSharedFileFromIssue(params, context) {
        return this.currying(_endpoints_BacklogIssueApi__WEBPACK_IMPORTED_MODULE_7__.removeLinkToSharedFileFromIssue)(params, context);
    }
    getWikiPageList(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.getWikiPageList)(params, context);
    }
    countWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.countWikiPage)(params, context);
    }
    getWikiPageTagList(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.getWikiPageTagList)(params, context);
    }
    addWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.addWikiPage)(params, context);
    }
    getWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.getWikiPage)(params, context);
    }
    updateWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.updateWikiPage)(params, context);
    }
    deleteWikiPage(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.deleteWikiPage)(params, context);
    }
    getListOfWikiAttachments(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.getListOfWikiAttachments)(params, context);
    }
    attachFileToWiki(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.attachFileToWiki)(params, context);
    }
    getWikiPageAttachment(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.getWikiPageAttachment)(params, context);
    }
    removeWikiAttachment(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.removeWikiAttachment)(params, context);
    }
    getListOfSharedFilesOnWiki(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.getListOfSharedFilesOnWiki)(params, context);
    }
    linkSharedFilesToWiki(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.linkSharedFilesToWiki)(params, context);
    }
    removeLinkToSharedFileFromWiki(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.removeLinkToSharedFileFromWiki)(params, context);
    }
    getWikiPageHistory(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.getWikiPageHistory)(params, context);
    }
    getWikiPageStar(params, context) {
        return this.currying(_endpoints_BacklogWikiApi__WEBPACK_IMPORTED_MODULE_8__.getWikiPageStar)(params, context);
    }
    addStar(params, context) {
        return this.currying(_endpoints_BacklogStarApi__WEBPACK_IMPORTED_MODULE_9__.addStar)(params, context);
    }
    getNotification(params, context) {
        return this.currying(_endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_10__.getNotification)(params, context);
    }
    countNotification(params, context) {
        return this.currying(_endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_10__.countNotification)(params, context);
    }
    resetUnreadNotificationCount(context) {
        return this.currying(_endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_10__.resetUnreadNotificationCount)(context);
    }
    readNotification(params, context) {
        return this.currying(_endpoints_BacklogNotificationApi__WEBPACK_IMPORTED_MODULE_10__.readNotification)(params, context);
    }
    getListOfGitRepositories(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.getListOfGitRepositories)(params, context);
    }
    getGitRepository(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.getGitRepository)(params, context);
    }
    getPullRequestList(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.getPullRequestList)(params, context);
    }
    getNumberOfPullRequests(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.getNumberOfPullRequests)(params, context);
    }
    addPullRequest(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.addPullRequest)(params, context);
    }
    getPullRequest(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.getPullRequest)(params, context);
    }
    updatePullRequest(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.updatePullRequest)(params, context);
    }
    getPullRequestComment(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.getPullRequestComment)(params, context);
    }
    addPullRequestComment(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.addPullRequestComment)(params, context);
    }
    getNumberOfPullRequestComments(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.getNumberOfPullRequestComments)(params, context);
    }
    updatePullRequestCommentInformation(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.updatePullRequestCommentInformation)(params, context);
    }
    getListOfPullRequestAttachment(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.getListOfPullRequestAttachment)(params, context);
    }
    downloadPullRequestAttachment(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.downloadPullRequestAttachment)(params, context);
    }
    deletePullRequestAttachments(params, context) {
        return this.currying(_endpoints_BacklogRepositoryApi__WEBPACK_IMPORTED_MODULE_11__.deletePullRequestAttachments)(params, context);
    }
    getWatchingList(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.getWatchingList)(params, context);
    }
    countWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.countWatching)(params, context);
    }
    getWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.getWatching)(params, context);
    }
    addWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.addWatching)(params, context);
    }
    updateWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.updateWatching)(params, context);
    }
    deleteWatching(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.deleteWatching)(params, context);
    }
    markWatchingAsRead(params, context) {
        return this.currying(_endpoints_BacklogWatchingApi__WEBPACK_IMPORTED_MODULE_12__.markWatchingAsRead)(params, context);
    }
    /** @deprecated */
    getProjectGroupList(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.getProjectGroupList)(params, context);
    }
    /** @deprecated */
    addProjectGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.addProjectGroup)(params, context);
    }
    /** @deprecated */
    deleteProjectGroup(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.deleteProjectGroup)(params, context);
    }
    /** @deprecated */
    getGroupIcon(params, context) {
        return this.currying(_endpoints_BacklogGroupApi__WEBPACK_IMPORTED_MODULE_4__.getGroupIcon)(params, context);
    }
    getLicence(context) {
        return this.currying(_endpoints_BacklogLicenseApi__WEBPACK_IMPORTED_MODULE_13__.getLicence)(context);
    }
    getListOfTeams(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.getListOfTeams)(params, context);
    }
    addTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.addTeam)(params, context);
    }
    getTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.getTeam)(params, context);
    }
    updateTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.updateTeam)(params, context);
    }
    deleteTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.deleteTeam)(params, context);
    }
    getTeamIcon(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.getTeamIcon)(params, context);
    }
    getProjectTeamList(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.getProjectTeamList)(params, context);
    }
    addProjectTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.addProjectTeam)(params, context);
    }
    deleteProjectTeam(params, context) {
        return this.currying(_endpoints_BacklogTeamApi__WEBPACK_IMPORTED_MODULE_14__.deleteProjectTeam)(params, context);
    }
    getRateLimit(context) {
        return this.currying(_endpoints_BacklogRateLimitApi__WEBPACK_IMPORTED_MODULE_15__.getRateLimit)(context);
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

/***/ "./src/_metadata/ApiSpec.ts":
/*!**********************************!*\
  !*** ./src/_metadata/ApiSpec.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getApiSpecMetadata: () => (/* binding */ getApiSpecMetadata),
/* harmony export */   registerApiSpecMetadata: () => (/* binding */ registerApiSpecMetadata)
/* harmony export */ });
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../errors/BacklogError */ "./src/errors/BacklogError.ts");
/* harmony import */ var _utils_metadata_MetadataApiSpecInfo__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/metadata/MetadataApiSpecInfo */ "./src/utils/metadata/MetadataApiSpecInfo.ts");


const api_spec_list_metadata = new (class {
    constructor() {
        this.init = false;
        this.api_spec_list = [];
    }
    addApiSpec(api_spec_list) {
        this.api_spec_list.push(...api_spec_list);
        this.init = true;
    }
    getApiSpec(endpoint, method) {
        if (!this.init) {
            throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Metadata not loaded: To use metadata, you need to call `loadBacklogMetadata()` beforehand.");
        }
        for (const spec of this.api_spec_list) {
            if (spec.endpoint === endpoint && spec.method === method) {
                return spec;
            }
        }
        return undefined;
    }
    createMetadataApiSpecInfo(api_spec) {
        return new _utils_metadata_MetadataApiSpecInfo__WEBPACK_IMPORTED_MODULE_1__.MetadataApiSpecInfo(api_spec);
    }
})();
function registerApiSpecMetadata(callback) {
    api_spec_list_metadata.addApiSpec(callback());
}
function getApiSpecMetadata() {
    return api_spec_list_metadata;
}


/***/ }),

/***/ "./src/_metadata/ApiSpecList.ts":
/*!**************************************!*\
  !*** ./src/_metadata/ApiSpecList.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadMetaData: () => (/* binding */ loadMetaData)
/* harmony export */ });
/* harmony import */ var _ApiSpec__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ApiSpec */ "./src/_metadata/ApiSpec.ts");
// automatically generated

function loadMetaData() {
    (0,_ApiSpec__WEBPACK_IMPORTED_MODULE_0__.registerApiSpecMetadata)(() => {
        return [{ "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-category/", "name": "add-category", "title": "Add Category", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/categories", "deprecated": false, "entity_path": "entities/Category" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-comment-notification/", "name": "add-comment-notification", "title": "Add Comment Notification", "role": ["Administrator", "Normal User", "Reporter", "Guest Reporter"], "method": "POST", "endpoint": "/api/v2/issues/:issueIdOrKey/comments/:commentId/notifications", "deprecated": false, "entity_path": "entities/IssueComment" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-comment/", "name": "add-comment", "title": "Add Comment", "role": ["Administrator", "Normal User", "Reporter", "Guest Reporter"], "method": "POST", "endpoint": "/api/v2/issues/:issueIdOrKey/comments", "deprecated": false, "entity_path": "entities/IssueComment" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-custom-field/", "name": "add-custom-field", "title": "Add Custom Field", "role": ["Administrator", "Project Administrator"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/customFields", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-group/", "name": "add-group", "title": "Add Group", "role": ["Administrator"], "method": "POST", "endpoint": "/api/v2/groups", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-issue-type/", "name": "add-issue-type", "title": "Add Issue Type", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/issueTypes", "deprecated": false, "entity_path": "entities/IssueTypeDetailed" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-issue/", "name": "add-issue", "title": "Add Issue", "role": ["Administrator", "Normal User", "Reporter", "Guest Reporter"], "method": "POST", "endpoint": "/api/v2/issues", "deprecated": false, "entity_path": "entities/Issue" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-list-item-for-list-type-custom-field/", "name": "add-list-item-for-list-type-custom-field", "title": "Add List Item for List Type Custom Field", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/customFields/:id/items", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-project-administrator/", "name": "add-project-administrator", "title": "Add Project Administrator", "role": ["Administrator"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/administrators", "deprecated": false, "entity_path": "entities/User" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-project-group/", "name": "add-project-group", "title": "Add Project Group", "role": ["Administrator", "Project Administrator"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/groups", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-project-team/", "name": "add-project-team", "title": "Add Project Team", "role": ["Administrator", "Project Administrator"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/teams", "deprecated": false, "entity_path": "entities/Team" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-project-user/", "name": "add-project-user", "title": "Add Project User", "role": ["Administrator", "Project Administrator"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/users", "deprecated": false, "entity_path": "entities/User" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-project/", "name": "add-project", "title": "Add Project", "role": ["Administrator"], "method": "POST", "endpoint": "/api/v2/projects", "deprecated": false, "entity_path": "entities/Project" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-pull-request-comment/", "name": "add-pull-request-comment", "title": "Add Pull Request Comment", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/comments", "deprecated": false, "entity_path": "entities/PullRequestComment" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-pull-request/", "name": "add-pull-request", "title": "Add Pull Request", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests", "deprecated": false, "entity_path": "entities/PullRequest" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-recently-viewed-issue/", "name": "add-recently-viewed-issue", "title": "Add Recently Viewed Issue", "role": ["All"], "method": "POST", "endpoint": "/api/v2/users/myself/recentlyViewedIssues", "deprecated": false, "entity_path": "entities/Issue" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-recently-viewed-wiki/", "name": "add-recently-viewed-wiki", "title": "Add Recently Viewed Wiki", "role": ["All"], "method": "POST", "endpoint": "/api/v2/users/myself/recentlyViewedWikis", "deprecated": false, "entity_path": "entities/RecentlyViewedWiki" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-star/", "name": "add-star", "title": "Add Star", "role": ["All"], "method": "POST", "endpoint": "/api/v2/stars", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-status/", "name": "add-status", "title": "Add Status", "role": ["Administrator"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/statuses", "deprecated": false, "entity_path": "entities/IssueStatus" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-team/", "name": "add-team", "title": "Add Team", "role": ["Administrator"], "method": "POST", "endpoint": "/api/v2/teams", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-user/", "name": "add-user", "title": "Add User", "role": ["Administrator", "Project Administrator"], "method": "POST", "endpoint": "/api/v2/users", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-version-milestone/", "name": "add-versionmilestone", "title": "Add Version/Milestone", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/versions", "deprecated": false, "entity_path": "entities/Version" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-watching/", "name": "add-watching", "title": "Add Watching", "role": ["All"], "method": "POST", "endpoint": "/api/v2/watchings", "deprecated": false, "entity_path": "entities/WatchingItem" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-webhook/", "name": "add-webhook", "title": "Add Webhook", "role": ["Administrator", "Project Administrator"], "method": "POST", "endpoint": "/api/v2/projects/:projectIdOrKey/webhooks", "deprecated": false, "entity_path": "entities/Webhook" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/add-wiki-page/", "name": "add-wiki-page", "title": "Add Wiki Page", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/wikis", "deprecated": false, "entity_path": "entities/Wiki" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/attach-file-to-wiki/", "name": "attach-file-to-wiki", "title": "Attach File to Wiki", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/wikis/:wikiId/attachments", "deprecated": false, "entity_path": "entities/WikiAttachmentFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/count-comment/", "name": "count-comment", "title": "Count Comment", "role": ["All"], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey/comments/count", "deprecated": false, "entity_path": "entities/IssueCommentCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/count-issue/", "name": "count-issue", "title": "Count Issue", "role": ["All"], "method": "GET", "endpoint": "/api/v2/issues/count", "deprecated": false, "entity_path": "entities/IssueCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/count-notification/", "name": "count-notification", "title": "Count Notification", "role": ["All"], "method": "GET", "endpoint": "/api/v2/notifications/count", "deprecated": false, "entity_path": "entities/NotificationCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/count-user-received-stars/", "name": "count-user-received-stars", "title": "Count User Received Stars", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/:userId/stars/count", "deprecated": false, "entity_path": "entities/StarCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/count-watching/", "name": "count-watching", "title": "Count Watching", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/:userId/watchings/count", "deprecated": false, "entity_path": "entities/WatchingItemCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/count-wiki-page/", "name": "count-wiki-page", "title": "Count Wiki Page", "role": ["All"], "method": "GET", "endpoint": "/api/v2/wikis/count", "deprecated": false, "entity_path": "entities/WikiCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-category/", "name": "delete-category", "title": "Delete Category", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/categories/:id", "deprecated": false, "entity_path": "entities/Category" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-comment/", "name": "delete-comment", "title": "Delete Comment", "role": ["All"], "method": "DELETE", "endpoint": "/api/v2/issues/:issueIdOrKey/comments/:commentId", "deprecated": false, "entity_path": "entities/IssueComment" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-custom-field/", "name": "delete-custom-field", "title": "Delete Custom Field", "role": ["Administrator", "Project Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/customFields/:id", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-group/", "name": "delete-group", "title": "Delete Group", "role": ["Administrator"], "method": "DELETE", "endpoint": "/api/v2/groups/:groupId", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-issue-attachment/", "name": "delete-issue-attachment", "title": "Delete Issue Attachment", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/issues/:issueIdOrKey/attachments/:attachmentId", "deprecated": false, "entity_path": "entities/IssueAttachmentFile" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-issue-type/", "name": "delete-issue-type", "title": "Delete Issue Type", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/issueTypes/:id", "deprecated": false, "entity_path": "entities/IssueTypeDetailed" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-issue/", "name": "delete-issue", "title": "Delete Issue", "role": ["Administrator", "Project Administrator"], "method": "DELETE", "endpoint": "/api/v2/issues/:issueIdOrKey", "deprecated": false, "entity_path": "entities/Issue" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-list-item-for-list-type-custom-field/", "name": "delete-list-item-for-list-type-custom-field", "title": "Delete List Item for List Type Custom Field", "role": ["Administrator", "Project Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/customFields/:id/items/:itemId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-project-administrator/", "name": "delete-project-administrator", "title": "Delete Project Administrator", "role": ["Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/administrators", "deprecated": false, "entity_path": "entities/User" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-project-group/", "name": "delete-project-group", "title": "Delete Project Group", "role": ["Administrator", "Project Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/groups", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-project-team/", "name": "delete-project-team", "title": "Delete Project Team", "role": ["Administrator", "Project Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/teams", "deprecated": false, "entity_path": "entities/Team" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-project-user/", "name": "delete-project-user", "title": "Delete Project User", "role": ["Administrator", "Project Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/users", "deprecated": false, "entity_path": "entities/User" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-project/", "name": "delete-project", "title": "Delete Project", "role": ["Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey", "deprecated": false, "entity_path": "entities/Project" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-pull-request-attachments/", "name": "delete-pull-request-attachments", "title": "Delete Pull Request Attachments", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/attachments/:attachmentId", "deprecated": false, "entity_path": "entities/PullRequestAttachmentFile" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-status/", "name": "delete-status", "title": "Delete Status", "role": ["Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/statuses/:id", "deprecated": false, "entity_path": "entities/ProjectStatus" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-team/", "name": "delete-team", "title": "Delete Team", "role": ["Administrator"], "method": "DELETE", "endpoint": "/api/v2/teams/:teamId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-user/", "name": "delete-user", "title": "Delete User", "role": ["Administrator"], "method": "DELETE", "endpoint": "/api/v2/users/:userId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-version/", "name": "delete-version", "title": "Delete Version", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/versions/:id", "deprecated": false, "entity_path": "entities/Version" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-watching/", "name": "delete-watching", "title": "Delete Watching", "role": ["All"], "method": "DELETE", "endpoint": "/api/v2/watchings/:watchingId", "deprecated": false, "entity_path": "entities/WatchingItem" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-webhook/", "name": "delete-webhook", "title": "Delete Webhook", "role": ["Administrator", "Project Administrator"], "method": "DELETE", "endpoint": "/api/v2/projects/:projectIdOrKey/webhooks/:webhookId", "deprecated": false, "entity_path": "entities/Webhook" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/delete-wiki-page/", "name": "delete-wiki-page", "title": "Delete Wiki Page", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/wikis/:wikiId", "deprecated": false, "entity_path": "entities/Wiki" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/download-pull-request-attachment/", "name": "download-pull-request-attachment", "title": "Download Pull Request Attachment", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/attachments/:attachmentId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-activity/", "name": "get-space-activity", "title": "Get Space Activity", "role": ["All"], "method": "GET", "endpoint": "/api/v2/activities/:activityId", "deprecated": false, "entity_path": "entities/Activity" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-category-list/", "name": "get-category-list", "title": "Get Category List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/categories", "deprecated": false, "entity_path": "entities/Category[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-comment-list/", "name": "get-comment-list", "title": "Get Comment List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey/comments", "deprecated": false, "entity_path": "entities/IssueComment[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-comment/", "name": "get-comment", "title": "Get Comment", "role": ["All"], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey/comments/:commentId", "deprecated": false, "entity_path": "entities/IssueComment" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-custom-field-list/", "name": "get-custom-field-list", "title": "Get Custom Field List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/customFields", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-file/", "name": "get-file", "title": "Get File", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/files/:sharedFileId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-git-repository/", "name": "get-git-repository", "title": "Get Git Repository", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName", "deprecated": false, "entity_path": "entities/Repository" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-group-icon/", "name": "get-group-icon", "title": "Get Group Icon", "role": ["All"], "method": "GET", "endpoint": "/api/v2/groups/:groupId/icon", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-group/", "name": "get-group", "title": "Get Group", "role": ["Administrator"], "method": "GET", "endpoint": "/api/v2/groups/:groupId", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-issue-attachment/", "name": "get-issue-attachment", "title": "Get Issue Attachment", "role": ["Administrator", "Normal User", "Reporter", "Guest Reporter"], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey/attachments/:attachmentId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-issue-list/", "name": "get-issue-list", "title": "Get Issue List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/issues", "deprecated": false, "entity_path": "entities/Issue[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-issue-participant-list/", "name": "get-issue-participant-list", "title": "Get Issue Participant List", "role": [], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey/participants", "deprecated": false, "entity_path": "entities/User[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-issue-type-list/", "name": "get-issue-type-list", "title": "Get Issue Type List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/issueTypes", "deprecated": false, "entity_path": "entities/IssueTypeDetailed[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-issue/", "name": "get-issue", "title": "Get Issue", "role": ["All"], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey", "deprecated": false, "entity_path": "entities/Issue" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-licence/", "name": "get-licence", "title": "Get Licence", "role": ["All"], "method": "GET", "endpoint": "/api/v2/space/licence", "deprecated": false, "entity_path": "entities/Licence" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-comment-notifications/", "name": "get-list-of-comment-notifications", "title": "Get List of Comment Notifications", "role": ["All"], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey/comments/:commentId/notifications", "deprecated": false, "entity_path": "entities/IssueCommentNotification[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-git-repositories/", "name": "get-list-of-git-repositories", "title": "Get List of Git Repositories", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories", "deprecated": false, "entity_path": "entities/Repository[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-groups/", "name": "get-list-of-groups", "title": "Get List of Groups", "role": ["Administrator", "Project Administrator"], "method": "GET", "endpoint": "/api/v2/groups", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-issue-attachments/", "name": "get-list-of-issue-attachments", "title": "Get List of Issue Attachments", "role": ["All"], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey/attachments", "deprecated": false, "entity_path": "entities/IssueAttachmentFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-linked-shared-files/", "name": "get-list-of-linked-shared-files", "title": "Get List of Linked Shared Files", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/issues/:issueIdOrKey/sharedFiles", "deprecated": false, "entity_path": "entities/SharedFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-project-administrators/", "name": "get-list-of-project-administrators", "title": "Get List of Project Administrators", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/administrators", "deprecated": false, "entity_path": "entities/User[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-pull-request-attachment/", "name": "get-list-of-pull-request-attachment", "title": "Get List of Pull Request Attachment", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/attachments", "deprecated": false, "entity_path": "entities/PullRequestAttachmentFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-recently-viewed-issues/", "name": "get-list-of-recently-viewed-issues", "title": "Get List of Recently Viewed Issues", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/myself/recentlyViewedIssues", "deprecated": false, "entity_path": "entities/RecentlyViewedIssue[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-recently-viewed-projects/", "name": "get-list-of-recently-viewed-projects", "title": "Get List of Recently Viewed Projects", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/myself/recentlyViewedProjects", "deprecated": false, "entity_path": "entities/RecentlyViewedProject[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-recently-viewed-wikis/", "name": "get-list-of-recently-viewed-wikis", "title": "Get List of Recently Viewed Wikis", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/myself/recentlyViewedWikis", "deprecated": false, "entity_path": "entities/RecentlyViewedWiki[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-shared-files-on-wiki/", "name": "get-list-of-shared-files-on-wiki", "title": "Get List of Shared Files on Wiki", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/wikis/:wikiId/sharedFiles", "deprecated": false, "entity_path": "entities/SharedFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-shared-files/", "name": "get-list-of-shared-files", "title": "Get List of Shared Files", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/files/metadata/:path", "deprecated": false, "entity_path": "entities/SharedFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-teams/", "name": "get-list-of-teams", "title": "Get List of Teams", "role": ["Administrator", "Project Administrator"], "method": "GET", "endpoint": "/api/v2/teams", "deprecated": false, "entity_path": "entities/Team[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-webhooks/", "name": "get-list-of-webhooks", "title": "Get List of Webhooks", "role": ["Administrator", "Project Administrator"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/webhooks", "deprecated": false, "entity_path": "entities/Webhook[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-list-of-wiki-attachments/", "name": "get-list-of-wiki-attachments", "title": "Get List of Wiki attachments", "role": ["All"], "method": "GET", "endpoint": "/api/v2/wikis/:wikiId/attachments", "deprecated": false, "entity_path": "entities/WikiAttachmentFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-notification/", "name": "get-notification", "title": "Get Notification", "role": ["All"], "method": "GET", "endpoint": "/api/v2/notifications", "deprecated": false, "entity_path": "entities/UserNotification[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-number-of-pull-request-comments/", "name": "get-number-of-pull-request-comments", "title": "Get Number of Pull Request Comments", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/comments/count", "deprecated": false, "entity_path": "entities/PullRequestCommentCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-number-of-pull-requests/", "name": "get-number-of-pull-requests", "title": "Get Number of Pull Requests", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/count", "deprecated": false, "entity_path": "entities/PullRequestCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-own-user/", "name": "get-own-user", "title": "Get Own User", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/myself", "deprecated": false, "entity_path": "entities/User" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-priority-list/", "name": "get-priority-list", "title": "Get Priority List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/priorities", "deprecated": false, "entity_path": "entities/Priority[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-project-disk-usage/", "name": "get-project-disk-usage", "title": "Get Project Disk Usage", "role": ["Administrator"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/diskUsage", "deprecated": false, "entity_path": "entities/ProjectDiskUsage" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-project-group-list/", "name": "get-project-group-list", "title": "Get Project Group List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/groups", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-project-icon/", "name": "get-project-icon", "title": "Get Project Icon", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/image", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-project-list/", "name": "get-project-list", "title": "Get Project List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects", "deprecated": false, "entity_path": "entities/Project[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-project-recent-updates/", "name": "get-project-recent-updates", "title": "Get Project Recent Updates", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/activities", "deprecated": false, "entity_path": "entities/ProjectActivity[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-project-team-list/", "name": "get-project-team-list", "title": "Get Project Team List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/teams", "deprecated": false, "entity_path": "entities/Team[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-project-user-list/", "name": "get-project-user-list", "title": "Get Project User List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/users", "deprecated": false, "entity_path": "entities/User[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-project/", "name": "get-project", "title": "Get Project", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey", "deprecated": false, "entity_path": "entities/Project" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-pull-request-comment/", "name": "get-pull-request-comment", "title": "Get Pull Request Comment", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/comments", "deprecated": false, "entity_path": "entities/PullRequestComment" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-pull-request-list/", "name": "get-pull-request-list", "title": "Get Pull Request List", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests", "deprecated": false, "entity_path": "entities/PullRequest" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-pull-request/", "name": "get-pull-request", "title": "Get Pull Request", "role": ["Administrator", "Normal User"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number", "deprecated": false, "entity_path": "entities/PullRequest" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-rate-limit/", "name": "get-rate-limit", "title": "Get Rate Limit", "role": ["All"], "method": "GET", "endpoint": "/api/v2/rateLimit", "deprecated": false, "entity_path": "entities/RateLimit" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-received-star-list/", "name": "get-received-star-list", "title": "Get Received Star List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/:userId/stars", "deprecated": false, "entity_path": "entities/Star[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-recent-updates/", "name": "get-recent-updates", "title": "Get Recent Updates", "role": ["All"], "method": "GET", "endpoint": "/api/v2/space/activities", "deprecated": false, "entity_path": "entities/SpaceActivity[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-resolution-list/", "name": "get-resolution-list", "title": "Get Resolution List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/resolutions", "deprecated": false, "entity_path": "entities/Resolution[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-space-disk-usage/", "name": "get-space-disk-usage", "title": "Get Space Disk Usage", "role": ["Administrator"], "method": "GET", "endpoint": "/api/v2/space/diskUsage", "deprecated": false, "entity_path": "entities/SpaceDiskUsage" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-space-logo/", "name": "get-space-logo", "title": "Get Space Logo", "role": ["All"], "method": "GET", "endpoint": "/api/v2/space/image", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-space-notification/", "name": "get-space-notification", "title": "Get Space Notification", "role": ["All"], "method": "GET", "endpoint": "/api/v2/space/notification", "deprecated": false, "entity_path": "entities/SpaceNotification" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-space/", "name": "get-space", "title": "Get Space", "role": ["All"], "method": "GET", "endpoint": "/api/v2/space", "deprecated": false, "entity_path": "entities/Space" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-status-list-of-project/", "name": "get-status-list-of-project", "title": "Get Status List of Project", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/statuses", "deprecated": false, "entity_path": "entities/ProjectStatus[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-status-list/", "name": "get-status-list", "title": "Get Status List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/statuses", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-team-icon/", "name": "get-team-icon", "title": "Get Team Icon", "role": ["All"], "method": "GET", "endpoint": "/api/v2/teams/:teamId/icon", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-team/", "name": "get-team", "title": "Get Team", "role": ["Administrator"], "method": "GET", "endpoint": "/api/v2/teams/:teamId", "deprecated": false, "entity_path": "entities/Team" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-user-icon/", "name": "get-user-icon", "title": "Get User Icon", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/:userId/icon", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-user-list/", "name": "get-user-list", "title": "Get User List", "role": ["Administrator", "Project Administrator"], "method": "GET", "endpoint": "/api/v2/users", "deprecated": false, "entity_path": "entities/User[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-user-recent-updates/", "name": "get-user-recent-updates", "title": "Get User Recent Updates", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/:userId/activities", "deprecated": false, "entity_path": "entities/UserActivity[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-user/", "name": "get-user", "title": "Get User", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/:userId", "deprecated": false, "entity_path": "entities/User" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-version-milestone-list/", "name": "get-versionmilestone-list", "title": "Get Version/Milestone List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/versions", "deprecated": false, "entity_path": "entities/Version[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-watching-list/", "name": "get-watching-list", "title": "Get Watching List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/users/:userId/watchings", "deprecated": false, "entity_path": "entities/WatchingItem[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-watching/", "name": "get-watching", "title": "Get Watching", "role": ["All"], "method": "GET", "endpoint": "/api/v2/watchings/:watchingId", "deprecated": false, "entity_path": "entities/WatchingItem" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-webhook/", "name": "get-webhook", "title": "Get Webhook", "role": ["Administrator", "Project Administrator"], "method": "GET", "endpoint": "/api/v2/projects/:projectIdOrKey/webhooks/:webhookId", "deprecated": false, "entity_path": "entities/Webhook" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-wiki-page-attachment/", "name": "get-wiki-page-attachment", "title": "Get Wiki Page Attachment", "role": ["All"], "method": "GET", "endpoint": "/api/v2/wikis/:wikiId/attachments/:attachmentId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-wiki-page-history/", "name": "get-wiki-page-history", "title": "Get Wiki Page History", "role": ["All"], "method": "GET", "endpoint": "/api/v2/wikis/:wikiId/history", "deprecated": false, "entity_path": "entities/WikiHistory[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-wiki-page-list/", "name": "get-wiki-page-list", "title": "Get Wiki Page List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/wikis", "deprecated": false, "entity_path": "entities/Wiki[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-wiki-page-star/", "name": "get-wiki-page-star", "title": "Get Wiki Page Star", "role": ["All"], "method": "GET", "endpoint": "/api/v2/wikis/:wikiId/stars", "deprecated": false, "entity_path": "entities/Star[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-wiki-page-tag-list/", "name": "get-wiki-page-tag-list", "title": "Get Wiki Page Tag List", "role": ["All"], "method": "GET", "endpoint": "/api/v2/wikis/tags", "deprecated": false, "entity_path": "entities/WikiTag[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/get-wiki-page/", "name": "get-wiki-page", "title": "Get Wiki Page", "role": ["All"], "method": "GET", "endpoint": "/api/v2/wikis/:wikiId", "deprecated": false, "entity_path": "entities/Wiki" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/link-shared-files-to-issue/", "name": "link-shared-files-to-issue", "title": "Link Shared Files to Issue", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/issues/:issueIdOrKey/sharedFiles", "deprecated": false, "entity_path": "entities/SharedFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/link-shared-files-to-wiki/", "name": "link-shared-files-to-wiki", "title": "Link Shared Files to Wiki", "role": ["Administrator", "Normal User"], "method": "POST", "endpoint": "/api/v2/wikis/:wikiId/sharedFiles", "deprecated": false, "entity_path": "entities/SharedFile[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/mark-watching-as-read/", "name": "mark-watching-as-read", "title": "Mark Watching as Read", "role": ["All"], "method": "POST", "endpoint": "/api/v2/watchings/:watchingId/markAsRead", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/post-attachment-file/", "name": "post-attachment-file", "title": "Post Attachment File", "role": ["Administrator", "Normal User", "Reporter", "Guest Reporter"], "method": "POST", "endpoint": "/api/v2/space/attachment", "deprecated": false, "entity_path": "entities/AttachmentFile" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/read-notification/", "name": "read-notification", "title": "Read Notification", "role": ["All"], "method": "POST", "endpoint": "/api/v2/notifications/:id/markAsRead", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/remove-link-to-shared-file-from-issue/", "name": "remove-link-to-shared-file-from-issue", "title": "Remove Link to Shared File from Issue", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/issues/:issueIdOrKey/sharedFiles/:id", "deprecated": false, "entity_path": "entities/SharedFile" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/remove-link-to-shared-file-from-wiki/", "name": "remove-link-to-shared-file-from-wiki", "title": "Remove Link to Shared File from Wiki", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/wikis/:wikiId/sharedFiles/:id", "deprecated": false, "entity_path": "entities/SharedFile" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/remove-wiki-attachment/", "name": "remove-wiki-attachment", "title": "Remove Wiki Attachment", "role": ["Administrator", "Normal User"], "method": "DELETE", "endpoint": "/api/v2/wikis/:wikiId/attachments/:attachmentId", "deprecated": false, "entity_path": "entities/WikiAttachmentFile" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/reset-unread-notification-count/", "name": "reset-unread-notification-count", "title": "Reset Unread Notification Count", "role": ["All"], "method": "POST", "endpoint": "/api/v2/notifications/markAsRead", "deprecated": false, "entity_path": "entities/NotificationUnreadCount" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-category/", "name": "update-category", "title": "Update Category", "role": ["Administrator", "Normal User"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/categories/:id", "deprecated": false, "entity_path": "entities/Category" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-comment/", "name": "update-comment", "title": "Update comment", "role": ["Administrator", "Normal User", "Reporter", "Guest Reporter"], "method": "PATCH", "endpoint": "/api/v2/issues/:issueIdOrKey/comments/:commentId", "deprecated": false, "entity_path": "entities/IssueComment" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-custom-field/", "name": "update-custom-field", "title": "Update Custom Field", "role": ["Administrator", "Project Administrator"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/customFields/:id", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-group/", "name": "update-group", "title": "Update Group", "role": ["Administrator"], "method": "PATCH", "endpoint": "/api/v2/groups/:groupId", "deprecated": true, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-issue-type/", "name": "update-issue-type", "title": "Update Issue Type", "role": ["Administrator", "Normal User"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/issueTypes/:id", "deprecated": false, "entity_path": "entities/IssueTypeDetailed" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-issue/", "name": "update-issue", "title": "Update Issue", "role": ["Administrator", "Normal User"], "method": "PATCH", "endpoint": "/api/v2/issues/:issueIdOrKey", "deprecated": false, "entity_path": "entities/Issue" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-list-item-for-list-type-custom-field/", "name": "update-list-item-for-list-type-custom-field", "title": "Update List Item for List Type Custom Field", "role": ["Administrator", "Project Administrator"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/customFields/:id/items/:itemId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-order-of-status/", "name": "update-order-of-status", "title": "Update Order of Status", "role": ["Administrator"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/statuses/updateDisplayOrder", "deprecated": false, "entity_path": "entities/ProjectStatus[]" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-project/", "name": "update-project", "title": "Update Project", "role": ["Administrator", "Project Administrator"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey", "deprecated": false, "entity_path": "entities/Project" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-pull-request-comment-information/", "name": "update-pull-request-comment-information", "title": "Update Pull Request Comment Information", "role": ["Administrator", "Normal User"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number/comments/:commentId", "deprecated": false, "entity_path": "entities/PullRequestComment" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-pull-request/", "name": "update-pull-request", "title": "Update Pull Request", "role": ["Administrator", "Normal User"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/git/repositories/:repoIdOrName/pullRequests/:number", "deprecated": false, "entity_path": "entities/PullRequest" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-space-notification/", "name": "update-space-notification", "title": "Update Space Notification", "role": ["Administrator"], "method": "PUT", "endpoint": "/api/v2/space/notification", "deprecated": false, "entity_path": "entities/SpaceNotification" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-status/", "name": "update-status", "title": "Update Status", "role": ["Administrator"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/statuses/:id", "deprecated": false, "entity_path": "entities/ProjectStatus" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-team/", "name": "update-team", "title": "Update Team", "role": ["Administrator"], "method": "PATCH", "endpoint": "/api/v2/teams/:teamId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-user/", "name": "update-user", "title": "Update User", "role": ["Administrator"], "method": "PATCH", "endpoint": "/api/v2/users/:userId", "deprecated": false, "entity_path": "" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-version-milestone/", "name": "update-versionmilestone", "title": "Update Version/Milestone", "role": ["Administrator", "Normal User"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/versions/:id", "deprecated": false, "entity_path": "entities/Version" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-watching/", "name": "update-watching", "title": "Update Watching", "role": ["All"], "method": "PATCH", "endpoint": "/api/v2/watchings/:watchingId", "deprecated": false, "entity_path": "entities/WatchingItem" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-webhook/", "name": "update-webhook", "title": "Update Webhook", "role": ["Administrator", "Project Administrator"], "method": "PATCH", "endpoint": "/api/v2/projects/:projectIdOrKey/webhooks/:webhookId", "deprecated": false, "entity_path": "entities/Webhook" }, { "doc_url": "https://developer.nulab.com/docs/backlog/api/2/update-wiki-page/", "name": "update-wiki-page", "title": "Update Wiki Page", "role": ["Administrator", "Normal User"], "method": "PATCH", "endpoint": "/api/v2/wikis/:wikiId", "deprecated": false, "entity_path": "entities/Wiki" }];
    });
}


/***/ }),

/***/ "./src/_metadata/EntityPropertyMap.ts":
/*!********************************************!*\
  !*** ./src/_metadata/EntityPropertyMap.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadMetaData: () => (/* binding */ loadMetaData)
/* harmony export */ });
/* harmony import */ var _PropertyInfoMap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./PropertyInfoMap */ "./src/_metadata/PropertyInfoMap.ts");
// automatically generated

function loadMetaData() {
    (0,_PropertyInfoMap__WEBPACK_IMPORTED_MODULE_0__.registerEntityMetadata)(() => {
        return new Map([["entities/Project", { "path": "entities/Project", "type_name": "Project", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectKey", "types": ["string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "chartEnabled", "types": ["boolean"], "optional": false }, { "name": "useResolvedForChart", "types": ["boolean"], "optional": false }, { "name": "subtaskingEnabled", "types": ["boolean"], "optional": false }, { "name": "projectLeaderCanEditProjectLeader", "types": ["boolean"], "optional": false }, { "name": "useWiki", "types": ["boolean"], "optional": false }, { "name": "useFileSharing", "types": ["boolean"], "optional": false }, { "name": "useWikiTreeView", "types": ["boolean"], "optional": false }, { "name": "useSubversion", "types": ["boolean"], "optional": false }, { "name": "useGit", "types": ["boolean"], "optional": false }, { "name": "useOriginalImageSizeAtWiki", "types": ["boolean"], "optional": false }, { "name": "textFormattingRule", "types": ["null", "string"], "optional": false }, { "name": "archived", "types": ["boolean"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }, { "name": "useDevAttributes", "types": ["boolean"], "optional": false }] }] }], ["entities/ActivityProject", { "path": "entities/ActivityProject", "type_name": "ActivityProject", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectKey", "types": ["string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "chartEnabled", "types": ["boolean"], "optional": false }, { "name": "useResolvedForChart", "types": ["boolean"], "optional": false }, { "name": "subtaskingEnabled", "types": ["boolean"], "optional": false }, { "name": "projectLeaderCanEditProjectLeader", "types": ["boolean"], "optional": false }, { "name": "useWiki", "types": ["boolean"], "optional": false }, { "name": "useFileSharing", "types": ["boolean"], "optional": false }, { "name": "useWikiTreeView", "types": ["boolean"], "optional": false }, { "name": "useOriginalImageSizeAtWiki", "types": ["boolean"], "optional": false }, { "name": "textFormattingRule", "types": ["null", "string"], "optional": false }, { "name": "archived", "types": ["boolean"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }, { "name": "useDevAttributes", "types": ["boolean"], "optional": false }] }] }], ["entities/NulabAccount", { "path": "entities/NulabAccount", "type_name": "NulabAccount", "type_info_list": [{ "properties": [{ "name": "nulabId", "types": ["string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "uniqueId", "types": ["string"], "optional": false }, { "name": "iconUrl", "types": ["string"], "optional": false }] }] }], ["entities/User", { "path": "entities/User", "type_name": "User", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "userId", "types": ["string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "roleType", "types": ["number"], "optional": false }, { "name": "lang", "types": ["null", "string"], "optional": false }, { "name": "nulabAccount", "types": ["object"], "optional": false }, { "name": "mailAddress", "types": ["string"], "optional": false }, { "name": "keyword", "types": ["string"], "optional": false }, { "name": "lastLoginTime", "types": ["string"], "optional": false }] }] }], ["entities/AttachmentFile", { "path": "entities/AttachmentFile", "type_name": "AttachmentFile", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "size", "types": ["number"], "optional": false }] }] }], ["entities/activities/ActivityAttachmentFile", { "path": "entities/activities/ActivityAttachmentFile", "type_name": "ActivityAttachmentFile", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "size", "types": ["number"], "optional": false }] }] }], ["entities/activities/ActivityExternalFileLinks", { "path": "entities/activities/ActivityExternalFileLinks", "type_name": "ActivityExternalFileLinks", "type_info_list": [{ "properties": [{ "name": "name", "types": ["string"], "optional": false }, { "name": "url", "types": ["string"], "optional": false }] }] }], ["entities/activities/ActivityGitRepository", { "path": "entities/activities/ActivityGitRepository", "type_name": "ActivityGitRepository", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "description", "types": ["string"], "optional": false }] }] }], ["entities/activities/ActivityMilestone", { "path": "entities/activities/ActivityMilestone", "type_name": "ActivityMilestone", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "start_date", "types": ["undefined", "string"], "optional": true }, { "name": "reference_date", "types": ["undefined", "string"], "optional": true }, { "name": "description", "types": ["string"], "optional": false }] }] }], ["entities/activities/ActivityNotification", { "path": "entities/activities/ActivityNotification", "type_name": "ActivityNotification", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "alreadyRead", "types": ["boolean"], "optional": false }, { "name": "reason", "types": ["number"], "optional": false }, { "name": "user", "types": ["object"], "optional": false }, { "name": "resourceAlreadyRead", "types": ["boolean"], "optional": false }] }] }], ["entities/activities/ActivitySharedFile", { "path": "entities/activities/ActivitySharedFile", "type_name": "ActivitySharedFile", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "dir", "types": ["string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "size", "types": ["number"], "optional": false }] }] }], ["entities/activities/ActivityTypeComment", { "path": "entities/activities/ActivityTypeComment", "type_name": "ActivityTypeComment", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "content", "types": ["string"], "optional": false }] }] }], ["entities/activities/ActivityTypeIssueChange", { "path": "entities/activities/ActivityTypeIssueChange", "type_name": "ActivityTypeIssueChange", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "field_text", "types": ["string"], "optional": false }, { "name": "new_value", "types": ["string"], "optional": false }, { "name": "old_value", "types": ["string"], "optional": false }, { "name": "type", "types": ["string"], "optional": false }] }] }], ["entities/activities/ActivityTypeProjectGroupParty", { "path": "entities/activities/ActivityTypeProjectGroupParty", "type_name": "ActivityTypeProjectGroupParty", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/activities/ActivityTypeProjectGroupProjectActivities", { "path": "entities/activities/ActivityTypeProjectGroupProjectActivities", "type_name": "ActivityTypeProjectGroupProjectActivities", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "type", "types": ["number"], "optional": false }] }] }], ["entities/activities/ActivityTypeIssueCreated", { "path": "entities/activities/ActivityTypeIssueCreated", "type_name": "ActivityTypeIssueCreated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeIssueUpdated", { "path": "entities/activities/ActivityTypeIssueUpdated", "type_name": "ActivityTypeIssueUpdated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeIssueCommented", { "path": "entities/activities/ActivityTypeIssueCommented", "type_name": "ActivityTypeIssueCommented", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeIssueDeleted", { "path": "entities/activities/ActivityTypeIssueDeleted", "type_name": "ActivityTypeIssueDeleted", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeWikiCreated", { "path": "entities/activities/ActivityTypeWikiCreated", "type_name": "ActivityTypeWikiCreated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeWikiUpdated", { "path": "entities/activities/ActivityTypeWikiUpdated", "type_name": "ActivityTypeWikiUpdated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeWikiDeleted", { "path": "entities/activities/ActivityTypeWikiDeleted", "type_name": "ActivityTypeWikiDeleted", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeFileAdded", { "path": "entities/activities/ActivityTypeFileAdded", "type_name": "ActivityTypeFileAdded", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeFileUpdated", { "path": "entities/activities/ActivityTypeFileUpdated", "type_name": "ActivityTypeFileUpdated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeFileDeleted", { "path": "entities/activities/ActivityTypeFileDeleted", "type_name": "ActivityTypeFileDeleted", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeSVNCommitted", { "path": "entities/activities/ActivityTypeSVNCommitted", "type_name": "ActivityTypeSVNCommitted", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeGitPushed", { "path": "entities/activities/ActivityTypeGitPushed", "type_name": "ActivityTypeGitPushed", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeGitRepositoryCreated", { "path": "entities/activities/ActivityTypeGitRepositoryCreated", "type_name": "ActivityTypeGitRepositoryCreated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeIssueMultiUpdated", { "path": "entities/activities/ActivityTypeIssueMultiUpdated", "type_name": "ActivityTypeIssueMultiUpdated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeProjectUserAdded", { "path": "entities/activities/ActivityTypeProjectUserAdded", "type_name": "ActivityTypeProjectUserAdded", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeProjectUserDeleted", { "path": "entities/activities/ActivityTypeProjectUserDeleted", "type_name": "ActivityTypeProjectUserDeleted", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeCommentNotificationAdded", { "path": "entities/activities/ActivityTypeCommentNotificationAdded", "type_name": "ActivityTypeCommentNotificationAdded", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypePullRequestAdded", { "path": "entities/activities/ActivityTypePullRequestAdded", "type_name": "ActivityTypePullRequestAdded", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypePullRequestUpdated", { "path": "entities/activities/ActivityTypePullRequestUpdated", "type_name": "ActivityTypePullRequestUpdated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeCommentAddedonPullRequest", { "path": "entities/activities/ActivityTypeCommentAddedonPullRequest", "type_name": "ActivityTypeCommentAddedonPullRequest", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypePullRequestDeleted", { "path": "entities/activities/ActivityTypePullRequestDeleted", "type_name": "ActivityTypePullRequestDeleted", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["unknown"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeMilestoneCreated", { "path": "entities/activities/ActivityTypeMilestoneCreated", "type_name": "ActivityTypeMilestoneCreated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeMilestoneUpdated", { "path": "entities/activities/ActivityTypeMilestoneUpdated", "type_name": "ActivityTypeMilestoneUpdated", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeMilestoneDeleted", { "path": "entities/activities/ActivityTypeMilestoneDeleted", "type_name": "ActivityTypeMilestoneDeleted", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeProjectGroupAdded", { "path": "entities/activities/ActivityTypeProjectGroupAdded", "type_name": "ActivityTypeProjectGroupAdded", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/activities/ActivityTypeProjectGroupDeleted", { "path": "entities/activities/ActivityTypeProjectGroupDeleted", "type_name": "ActivityTypeProjectGroupDeleted", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/Activity", { "path": "entities/Activity", "type_name": "Activity", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["unknown"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["object"], "optional": false }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/ApiRateLimit", { "path": "entities/ApiRateLimit", "type_name": "ApiRateLimit", "type_info_list": [{ "properties": [{ "name": "limit", "types": ["number"], "optional": false }, { "name": "remaining", "types": ["number"], "optional": false }, { "name": "reset", "types": ["number"], "optional": false }] }] }], ["entities/Category", { "path": "entities/Category", "type_name": "Category", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }] }] }], ["entities/ExternalFileLink", { "path": "entities/ExternalFileLink", "type_name": "ExternalFileLink", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "serviceType", "types": ["null", "string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "url", "types": ["string"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updatedUser", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/IssueAttachmentFile", { "path": "entities/IssueAttachmentFile", "type_name": "IssueAttachmentFile", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "size", "types": ["number"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }] }] }], ["entities/ProjectStatus", { "path": "entities/ProjectStatus", "type_name": "ProjectStatus", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "color", "types": ["string"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }] }] }], ["entities/IssueStatus", { "path": "entities/IssueStatus", "type_name": "IssueStatus", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "color", "types": ["string"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }] }] }], ["entities/IssueType", { "path": "entities/IssueType", "type_name": "IssueType", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "color", "types": ["string"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }] }] }], ["entities/Version", { "path": "entities/Version", "type_name": "Version", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "description", "types": ["undefined", "string"], "optional": true }, { "name": "startDate", "types": ["undefined", "string"], "optional": true }, { "name": "releaseDueDate", "types": ["undefined", "string"], "optional": true }, { "name": "archived", "types": ["boolean"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }] }] }], ["entities/Milestone", { "path": "entities/Milestone", "type_name": "Milestone", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "description", "types": ["undefined", "string"], "optional": true }, { "name": "startDate", "types": ["undefined", "string"], "optional": true }, { "name": "releaseDueDate", "types": ["undefined", "string"], "optional": true }, { "name": "archived", "types": ["boolean"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }] }] }], ["entities/Priority", { "path": "entities/Priority", "type_name": "Priority", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/Resolution", { "path": "entities/Resolution", "type_name": "Resolution", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/SharedFile", { "path": "entities/SharedFile", "type_name": "SharedFile", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "type", "types": ["string"], "optional": false }, { "name": "dir", "types": ["string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "size", "types": ["number"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updatedUser", "types": ["undefined", "object"], "optional": true }, { "name": "updated", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/Star", { "path": "entities/Star", "type_name": "Star", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "comment", "types": ["undefined", "string"], "optional": true }, { "name": "url", "types": ["string"], "optional": false }, { "name": "title", "types": ["string"], "optional": false }, { "name": "presenter", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }] }] }], ["entities/Issue", { "path": "entities/Issue", "type_name": "Issue", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "issueKey", "types": ["string"], "optional": false }, { "name": "keyId", "types": ["number"], "optional": false }, { "name": "issueType", "types": ["object"], "optional": false }, { "name": "summary", "types": ["string"], "optional": false }, { "name": "description", "types": ["string"], "optional": false }, { "name": "resolution", "types": ["undefined", "object"], "optional": true }, { "name": "priority", "types": ["object"], "optional": false }, { "name": "status", "types": ["object"], "optional": false }, { "name": "assignee", "types": ["undefined", "object"], "optional": true }, { "name": "category", "types": ["array"], "optional": false }, { "name": "versions", "types": ["array"], "optional": false }, { "name": "milestone", "types": ["array"], "optional": false }, { "name": "startDate", "types": ["null", "string"], "optional": false }, { "name": "dueDate", "types": ["null", "string"], "optional": false }, { "name": "estimatedHours", "types": ["null", "number"], "optional": false }, { "name": "actualHours", "types": ["null", "number"], "optional": false }, { "name": "parentIssueId", "types": ["null", "number"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updatedUser", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }, { "name": "customFields", "types": ["array"], "optional": false }, { "name": "attachments", "types": ["array"], "optional": false }, { "name": "sharedFiles", "types": ["array"], "optional": false }, { "name": "externalFileLinks", "types": ["array"], "optional": false }, { "name": "stars", "types": ["array"], "optional": false }] }] }], ["entities/changelogs/IssueCommentChangeLogString", { "path": "entities/changelogs/IssueCommentChangeLogString", "type_name": "IssueCommentChangeLogString", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null", "string"], "optional": false }, { "name": "originalValue", "types": ["null", "string"], "optional": false }, { "name": "attachmentInfo", "types": ["null"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["null"], "optional": false }] }] }], ["entities/changelogs/IssueCommentChangeLogDate", { "path": "entities/changelogs/IssueCommentChangeLogDate", "type_name": "IssueCommentChangeLogDate", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null", "string"], "optional": false }, { "name": "originalValue", "types": ["null", "string"], "optional": false }, { "name": "attachmentInfo", "types": ["null"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["null"], "optional": false }] }] }], ["entities/changelogs/IssueCommentChangeLogAttachment", { "path": "entities/changelogs/IssueCommentChangeLogAttachment", "type_name": "IssueCommentChangeLogAttachment", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null", "string"], "optional": false }, { "name": "originalValue", "types": ["null", "string"], "optional": false }, { "name": "attachmentInfo", "types": ["object"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["null"], "optional": false }] }] }], ["entities/changelogs/IssueCommentChangeLogNotification", { "path": "entities/changelogs/IssueCommentChangeLogNotification", "type_name": "IssueCommentChangeLogNotification", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null"], "optional": false }, { "name": "originalValue", "types": ["null"], "optional": false }, { "name": "attachmentInfo", "types": ["null"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["object"], "optional": false }] }] }], ["entities/changelogs/IssueCommentChangeLogCommit", { "path": "entities/changelogs/IssueCommentChangeLogCommit", "type_name": "IssueCommentChangeLogCommit", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["string"], "optional": false }, { "name": "originalValue", "types": ["null"], "optional": false }, { "name": "attachmentInfo", "types": ["null"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["null"], "optional": false }] }] }], ["entities/IssueCommentChangeLog", { "path": "entities/IssueCommentChangeLog", "type_name": "IssueCommentChangeLog", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null", "string"], "optional": false }, { "name": "originalValue", "types": ["null", "string"], "optional": false }, { "name": "attachmentInfo", "types": ["null"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["null"], "optional": false }] }, { "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null", "string"], "optional": false }, { "name": "originalValue", "types": ["null", "string"], "optional": false }, { "name": "attachmentInfo", "types": ["null"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["null"], "optional": false }] }, { "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null", "string"], "optional": false }, { "name": "originalValue", "types": ["null", "string"], "optional": false }, { "name": "attachmentInfo", "types": ["object"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["null"], "optional": false }] }, { "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null"], "optional": false }, { "name": "originalValue", "types": ["null"], "optional": false }, { "name": "attachmentInfo", "types": ["null"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["object"], "optional": false }] }, { "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["string"], "optional": false }, { "name": "originalValue", "types": ["null"], "optional": false }, { "name": "attachmentInfo", "types": ["null"], "optional": false }, { "name": "attributeInfo", "types": ["null"], "optional": false }, { "name": "notificationInfo", "types": ["null"], "optional": false }] }] }], ["entities/IssueCommentNotification", { "path": "entities/IssueCommentNotification", "type_name": "IssueCommentNotification", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "alreadyRead", "types": ["boolean"], "optional": false }, { "name": "reason", "types": ["number"], "optional": false }, { "name": "user", "types": ["object"], "optional": false }, { "name": "resourceAlreadyRead", "types": ["boolean"], "optional": false }] }] }], ["entities/IssueComment", { "path": "entities/IssueComment", "type_name": "IssueComment", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "issueId", "types": ["number"], "optional": false }, { "name": "content", "types": ["null", "string"], "optional": false }, { "name": "changeLog", "types": ["array"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }, { "name": "stars", "types": ["array"], "optional": false }, { "name": "notifications", "types": ["array"], "optional": false }] }] }], ["entities/IssueCommentCount", { "path": "entities/IssueCommentCount", "type_name": "IssueCommentCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/IssueCount", { "path": "entities/IssueCount", "type_name": "IssueCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/IssueTypeDetailed", { "path": "entities/IssueTypeDetailed", "type_name": "IssueTypeDetailed", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "color", "types": ["string"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }, { "name": "templateSummary", "types": ["string"], "optional": false }, { "name": "templateDescription", "types": ["string"], "optional": false }] }] }], ["entities/Licence", { "path": "entities/Licence", "type_name": "Licence", "type_info_list": [{ "properties": [{ "name": "licenceTypeId", "types": ["number"], "optional": false }, { "name": "projectLimit", "types": ["number"], "optional": false }, { "name": "userLimit", "types": ["number"], "optional": false }, { "name": "componentLimit", "types": ["number"], "optional": false }, { "name": "versionLimit", "types": ["number"], "optional": false }, { "name": "issueLimit", "types": ["number"], "optional": false }, { "name": "commentLimit", "types": ["number"], "optional": false }, { "name": "attachmentLimit", "types": ["number"], "optional": false }, { "name": "attachmentLimitPerFile", "types": ["number"], "optional": false }, { "name": "attachmentNumLimit", "types": ["number"], "optional": false }, { "name": "remoteAddress", "types": ["boolean"], "optional": false }, { "name": "remoteAddressLimit", "types": ["number"], "optional": false }, { "name": "wikiAttachment", "types": ["boolean"], "optional": false }, { "name": "wikiAttachmentLimitPerFile", "types": ["number"], "optional": false }, { "name": "wikiAttachmentNumLimit", "types": ["number"], "optional": false }, { "name": "fileSharing", "types": ["boolean"], "optional": false }, { "name": "subversion", "types": ["boolean"], "optional": false }, { "name": "subversionExternal", "types": ["boolean"], "optional": false }, { "name": "git", "types": ["boolean"], "optional": false }, { "name": "pullRequestAttachmentLimitPerFile", "types": ["number"], "optional": false }, { "name": "pullRequestAttachmentNumLimit", "types": ["number"], "optional": false }, { "name": "storageLimit", "types": ["number"], "optional": false }, { "name": "gantt", "types": ["boolean"], "optional": false }, { "name": "burndown", "types": ["boolean"], "optional": false }, { "name": "parentChildIssue", "types": ["boolean"], "optional": false }, { "name": "postIssueByMail", "types": ["boolean"], "optional": false }, { "name": "nulabAccount", "types": ["boolean"], "optional": false }, { "name": "attribute", "types": ["boolean"], "optional": false }, { "name": "attributeLimit", "types": ["number"], "optional": false }, { "name": "startedOn", "types": ["string"], "optional": false }, { "name": "limitDate", "types": ["string"], "optional": false }, { "name": "active", "types": ["boolean"], "optional": false }, { "name": "paymentId", "types": ["undefined", "null"], "optional": true }, { "name": "paymentMonth", "types": ["undefined", "null"], "optional": true }, { "name": "subscribedOn", "types": ["undefined", "string"], "optional": true }, { "name": "trialExpiryDate", "types": ["undefined", "null"], "optional": true }, { "name": "initialCosts", "types": ["undefined", "number"], "optional": true }, { "name": "price", "types": ["undefined", "number"], "optional": true }, { "name": "licenceKey", "types": ["undefined", "null"], "optional": true }, { "name": "nulabAppsIntegration", "types": ["boolean"], "optional": false }, { "name": "issueTemplate", "types": ["boolean"], "optional": false }, { "name": "createdUserId", "types": ["undefined", "number"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }, { "name": "updatedUserId", "types": ["undefined", "number"], "optional": true }, { "name": "updated", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/NotificationCount", { "path": "entities/NotificationCount", "type_name": "NotificationCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/NotificationUnreadCount", { "path": "entities/NotificationUnreadCount", "type_name": "NotificationUnreadCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/ProjectActivity", { "path": "entities/ProjectActivity", "type_name": "ProjectActivity", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["unknown"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }] }] }], ["entities/SpaceDiskUsageDetail", { "path": "entities/SpaceDiskUsageDetail", "type_name": "SpaceDiskUsageDetail", "type_info_list": [{ "properties": [{ "name": "projectId", "types": ["number"], "optional": false }, { "name": "issue", "types": ["number"], "optional": false }, { "name": "wiki", "types": ["number"], "optional": false }, { "name": "file", "types": ["number"], "optional": false }, { "name": "subversion", "types": ["number"], "optional": false }, { "name": "git", "types": ["number"], "optional": false }, { "name": "gitLFS", "types": ["number"], "optional": false }, { "name": "pullRequest", "types": ["number"], "optional": false }] }] }], ["entities/ProjectDiskUsage", { "path": "entities/ProjectDiskUsage", "type_name": "ProjectDiskUsage", "type_info_list": [{ "properties": [{ "name": "projectId", "types": ["number"], "optional": false }, { "name": "issue", "types": ["number"], "optional": false }, { "name": "wiki", "types": ["number"], "optional": false }, { "name": "file", "types": ["number"], "optional": false }, { "name": "subversion", "types": ["number"], "optional": false }, { "name": "git", "types": ["number"], "optional": false }, { "name": "gitLFS", "types": ["number"], "optional": false }, { "name": "pullRequest", "types": ["number"], "optional": false }] }] }], ["entities/PullRequestAttachmentFile", { "path": "entities/PullRequestAttachmentFile", "type_name": "PullRequestAttachmentFile", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "size", "types": ["number"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }] }] }], ["entities/PullRequestStatusBase", { "path": "entities/PullRequestStatusBase", "type_name": "PullRequestStatusBase", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/PullRequestStatusOpen", { "path": "entities/PullRequestStatusOpen", "type_name": "PullRequestStatusOpen", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/PullRequestStatusClosed", { "path": "entities/PullRequestStatusClosed", "type_name": "PullRequestStatusClosed", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/PullRequestStatusMerged", { "path": "entities/PullRequestStatusMerged", "type_name": "PullRequestStatusMerged", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/PullRequestStatus", { "path": "entities/PullRequestStatus", "type_name": "PullRequestStatus", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }, { "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/PullRequest", { "path": "entities/PullRequest", "type_name": "PullRequest", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "repositoryId", "types": ["number"], "optional": false }, { "name": "number", "types": ["number"], "optional": false }, { "name": "summary", "types": ["string"], "optional": false }, { "name": "description", "types": ["string"], "optional": false }, { "name": "base", "types": ["string"], "optional": false }, { "name": "branch", "types": ["string"], "optional": false }, { "name": "status", "types": ["object"], "optional": false }, { "name": "assignee", "types": ["null", "object"], "optional": false }, { "name": "issue", "types": ["null", "object"], "optional": false }, { "name": "baseCommit", "types": ["null", "string"], "optional": false }, { "name": "branchCommit", "types": ["null", "string"], "optional": false }, { "name": "mergeCommit", "types": ["null", "string"], "optional": false }, { "name": "closeAt", "types": ["null", "string"], "optional": false }, { "name": "mergeAt", "types": ["null", "string"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updatedUser", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }, { "name": "attachments", "types": ["array"], "optional": false }, { "name": "stars", "types": ["array"], "optional": false }] }] }], ["entities/changelogs/PullRequestCommentChangeLogUpdate", { "path": "entities/changelogs/PullRequestCommentChangeLogUpdate", "type_name": "PullRequestCommentChangeLogUpdate", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null", "string"], "optional": false }, { "name": "originalValue", "types": ["null", "string"], "optional": false }] }] }], ["entities/changelogs/PullRequestCommentChangeLogNotificationPullRequestCreate", { "path": "entities/changelogs/PullRequestCommentChangeLogNotificationPullRequestCreate", "type_name": "PullRequestCommentChangeLogNotificationPullRequestCreate", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["string"], "optional": false }, { "name": "originalValue", "types": ["null"], "optional": false }] }] }], ["entities/PullRequestCommentChangeLog", { "path": "entities/PullRequestCommentChangeLog", "type_name": "PullRequestCommentChangeLog", "type_info_list": [{ "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["null", "string"], "optional": false }, { "name": "originalValue", "types": ["null", "string"], "optional": false }] }, { "properties": [{ "name": "field", "types": ["string"], "optional": false }, { "name": "newValue", "types": ["string"], "optional": false }, { "name": "originalValue", "types": ["null"], "optional": false }] }] }], ["entities/PullRequestCommentNotification", { "path": "entities/PullRequestCommentNotification", "type_name": "PullRequestCommentNotification", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "alreadyRead", "types": ["boolean"], "optional": false }, { "name": "reason", "types": ["number"], "optional": false }, { "name": "user", "types": ["object"], "optional": false }, { "name": "resourceAlreadyRead", "types": ["boolean"], "optional": false }] }] }], ["entities/PullRequestComment", { "path": "entities/PullRequestComment", "type_name": "PullRequestComment", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "oldBlobId", "types": ["null", "string"], "optional": false }, { "name": "newBlobId", "types": ["null", "string"], "optional": false }, { "name": "filePath", "types": ["null", "string"], "optional": false }, { "name": "position", "types": ["null", "number"], "optional": false }, { "name": "content", "types": ["string"], "optional": false }, { "name": "changeLog", "types": ["array"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }, { "name": "stars", "types": ["array"], "optional": false }, { "name": "notifications", "types": ["array"], "optional": false }] }] }], ["entities/PullRequestCommentCount", { "path": "entities/PullRequestCommentCount", "type_name": "PullRequestCommentCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/PullRequestCount", { "path": "entities/PullRequestCount", "type_name": "PullRequestCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/RateLimit", { "path": "entities/RateLimit", "type_name": "RateLimit", "type_info_list": [{ "properties": [{ "name": "rateLimit", "types": ["object"], "optional": false }] }] }], ["entities/RecentlyViewedIssue", { "path": "entities/RecentlyViewedIssue", "type_name": "RecentlyViewedIssue", "type_info_list": [{ "properties": [{ "name": "issue", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/RecentlyViewedProject", { "path": "entities/RecentlyViewedProject", "type_name": "RecentlyViewedProject", "type_info_list": [{ "properties": [{ "name": "project", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/WikiTag", { "path": "entities/WikiTag", "type_name": "WikiTag", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }] }] }], ["entities/Wiki", { "path": "entities/Wiki", "type_name": "Wiki", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "content", "types": ["string"], "optional": false }, { "name": "tags", "types": ["array"], "optional": false }, { "name": "attachments", "types": ["array"], "optional": false }, { "name": "sharedFiles", "types": ["array"], "optional": false }, { "name": "stars", "types": ["array"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updatedUser", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/RecentlyViewedWiki", { "path": "entities/RecentlyViewedWiki", "type_name": "RecentlyViewedWiki", "type_info_list": [{ "properties": [{ "name": "page", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/Repository", { "path": "entities/Repository", "type_name": "Repository", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectId", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "description", "types": ["string"], "optional": false }, { "name": "hookUrl", "types": ["null", "string"], "optional": false }, { "name": "httpUrl", "types": ["string"], "optional": false }, { "name": "sshUrl", "types": ["string"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }, { "name": "pushedAt", "types": ["null", "string"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updatedUser", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/Space", { "path": "entities/Space", "type_name": "Space", "type_info_list": [{ "properties": [{ "name": "spaceKey", "types": ["string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "ownerId", "types": ["number"], "optional": false }, { "name": "lang", "types": ["null", "string"], "optional": false }, { "name": "timezone", "types": ["string"], "optional": false }, { "name": "reportSendTime", "types": ["string"], "optional": false }, { "name": "textFormattingRule", "types": ["null", "string"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/SpaceActivity", { "path": "entities/SpaceActivity", "type_name": "SpaceActivity", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["unknown"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }] }] }], ["entities/SpaceDiskUsage", { "path": "entities/SpaceDiskUsage", "type_name": "SpaceDiskUsage", "type_info_list": [{ "properties": [{ "name": "capacity", "types": ["number"], "optional": false }, { "name": "issue", "types": ["number"], "optional": false }, { "name": "wiki", "types": ["number"], "optional": false }, { "name": "file", "types": ["number"], "optional": false }, { "name": "subversion", "types": ["number"], "optional": false }, { "name": "git", "types": ["number"], "optional": false }, { "name": "gitLFS", "types": ["number"], "optional": false }, { "name": "pullRequest", "types": ["number"], "optional": false }, { "name": "details", "types": ["array"], "optional": false }] }] }], ["entities/SpaceNotification", { "path": "entities/SpaceNotification", "type_name": "SpaceNotification", "type_info_list": [{ "properties": [{ "name": "content", "types": ["string"], "optional": false }, { "name": "updated", "types": ["undefined", "string"], "optional": true }] }] }], ["entities/StarCount", { "path": "entities/StarCount", "type_name": "StarCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/Team", { "path": "entities/Team", "type_name": "Team", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "members", "types": ["array"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updatedUser", "types": ["undefined", "object"], "optional": true }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/UserActivity", { "path": "entities/UserActivity", "type_name": "UserActivity", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "type", "types": ["number"], "optional": false }, { "name": "content", "types": ["unknown"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "createdUser", "types": ["undefined", "object"], "optional": true }, { "name": "created", "types": ["undefined", "string"], "optional": true }, { "name": "notifications", "types": ["undefined", "array"], "optional": true }] }] }], ["entities/UserNotificationProject", { "path": "entities/UserNotificationProject", "type_name": "UserNotificationProject", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "projectKey", "types": ["string"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "chartEnabled", "types": ["boolean"], "optional": false }, { "name": "useResolvedForChart", "types": ["boolean"], "optional": false }, { "name": "subtaskingEnabled", "types": ["boolean"], "optional": false }, { "name": "projectLeaderCanEditProjectLeader", "types": ["boolean"], "optional": false }, { "name": "useWiki", "types": ["boolean"], "optional": false }, { "name": "useFileSharing", "types": ["boolean"], "optional": false }, { "name": "useWikiTreeView", "types": ["boolean"], "optional": false }, { "name": "useOriginalImageSizeAtWiki", "types": ["boolean"], "optional": false }, { "name": "textFormattingRule", "types": ["null", "string"], "optional": false }, { "name": "archived", "types": ["boolean"], "optional": false }, { "name": "displayOrder", "types": ["number"], "optional": false }, { "name": "useDevAttributes", "types": ["boolean"], "optional": false }] }] }], ["entities/UserNotification", { "path": "entities/UserNotification", "type_name": "UserNotification", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "alreadyRead", "types": ["boolean"], "optional": false }, { "name": "reason", "types": ["number"], "optional": false }, { "name": "user", "types": ["object"], "optional": false }, { "name": "resourceAlreadyRead", "types": ["boolean"], "optional": false }, { "name": "project", "types": ["undefined", "object"], "optional": true }, { "name": "issue", "types": ["undefined", "object"], "optional": true }, { "name": "comment", "types": ["undefined", "object"], "optional": true }, { "name": "pullRequest", "types": ["undefined", "object"], "optional": true }, { "name": "pullRequestComment", "types": ["undefined", "object"], "optional": true }, { "name": "sender", "types": ["object"], "optional": false }] }] }], ["entities/watchingitems/WatchingItemIssue", { "path": "entities/watchingitems/WatchingItemIssue", "type_name": "WatchingItemIssue", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "resourceAlreadyRead", "types": ["boolean"], "optional": false }, { "name": "note", "types": ["null", "string"], "optional": false }, { "name": "type", "types": ["string"], "optional": false }, { "name": "issue", "types": ["object"], "optional": false }, { "name": "lastContentUpdated", "types": ["string"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/WatchingItem", { "path": "entities/WatchingItem", "type_name": "WatchingItem", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "resourceAlreadyRead", "types": ["boolean"], "optional": false }, { "name": "note", "types": ["null", "string"], "optional": false }, { "name": "type", "types": ["string"], "optional": false }, { "name": "issue", "types": ["object"], "optional": false }, { "name": "lastContentUpdated", "types": ["string"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }] }] }], ["entities/WatchingItemCount", { "path": "entities/WatchingItemCount", "type_name": "WatchingItemCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/Webhook", { "path": "entities/Webhook", "type_name": "Webhook", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "description", "types": ["string"], "optional": false }, { "name": "hookUrl", "types": ["string"], "optional": false }, { "name": "allEvent", "types": ["boolean"], "optional": false }, { "name": "activityTypeIds", "types": ["array"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "updated", "types": ["string"], "optional": false }, { "name": "updatedUser", "types": ["object"], "optional": false }] }] }], ["entities/WikiAttachmentFile", { "path": "entities/WikiAttachmentFile", "type_name": "WikiAttachmentFile", "type_info_list": [{ "properties": [{ "name": "id", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "size", "types": ["number"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }] }] }], ["entities/WikiCount", { "path": "entities/WikiCount", "type_name": "WikiCount", "type_info_list": [{ "properties": [{ "name": "count", "types": ["number"], "optional": false }] }] }], ["entities/WikiHistory", { "path": "entities/WikiHistory", "type_name": "WikiHistory", "type_info_list": [{ "properties": [{ "name": "pageId", "types": ["number"], "optional": false }, { "name": "version", "types": ["number"], "optional": false }, { "name": "name", "types": ["string"], "optional": false }, { "name": "content", "types": ["string"], "optional": false }, { "name": "createdUser", "types": ["object"], "optional": false }, { "name": "created", "types": ["string"], "optional": false }] }] }]]);
    });
}


/***/ }),

/***/ "./src/_metadata/PropertyInfoMap.ts":
/*!******************************************!*\
  !*** ./src/_metadata/PropertyInfoMap.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getEntityPropertyMetadata: () => (/* binding */ getEntityPropertyMetadata),
/* harmony export */   registerEntityMetadata: () => (/* binding */ registerEntityMetadata)
/* harmony export */ });
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../errors/BacklogError */ "./src/errors/BacklogError.ts");
/* harmony import */ var _utils_metadata_MetadataPropertyInfo__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/metadata/MetadataPropertyInfo */ "./src/utils/metadata/MetadataPropertyInfo.ts");
/* harmony import */ var _utils_metadata_MetadataPropertyInfoTypeType__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/metadata/MetadataPropertyInfoTypeType */ "./src/utils/metadata/MetadataPropertyInfoTypeType.ts");
/* harmony import */ var _utils_metadata_MetadataTypeInfo__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/metadata/MetadataTypeInfo */ "./src/utils/metadata/MetadataTypeInfo.ts");




const entity_property_metadata = new (class {
    constructor() {
        this.init = false;
        this.entity_property = new Map();
    }
    addEntityProperty(entity_property) {
        this.entity_property = new Map([
            ...this.entity_property,
            ...entity_property,
        ]);
        this.init = true;
    }
    getEntityProperty(path) {
        if (!this.init) {
            throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Metadata not loaded: To use metadata, you need to call `loadBacklogMetadata()` beforehand.");
        }
        const prop = this.entity_property.get(path);
        return prop;
    }
    createMetadataTypeInfo(type_info_list) {
        return type_info_list.map((v) => new _utils_metadata_MetadataTypeInfo__WEBPACK_IMPORTED_MODULE_1__.MetadataTypeInfo(v.properties.map((p) => new _utils_metadata_MetadataPropertyInfo__WEBPACK_IMPORTED_MODULE_2__.MetadataPropertyInfo(p.name, p.types.map((t) => new _utils_metadata_MetadataPropertyInfoTypeType__WEBPACK_IMPORTED_MODULE_3__.MetadataPropertyInfoTypeType(t)), p.optional))));
    }
})();
function registerEntityMetadata(callback) {
    entity_property_metadata.addEntityProperty(callback());
}
function getEntityPropertyMetadata() {
    return entity_property_metadata;
}


/***/ }),

/***/ "./src/api/BacklogApiEndpoint.ts":
/*!***************************************!*\
  !*** ./src/api/BacklogApiEndpoint.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createUploadParam: () => (/* binding */ createUploadParam),
/* harmony export */   requestApiDelete: () => (/* binding */ requestApiDelete),
/* harmony export */   requestApiGet: () => (/* binding */ requestApiGet),
/* harmony export */   requestApiGetFile: () => (/* binding */ requestApiGetFile),
/* harmony export */   requestApiPatch: () => (/* binding */ requestApiPatch),
/* harmony export */   requestApiPost: () => (/* binding */ requestApiPost),
/* harmony export */   requestApiPostData: () => (/* binding */ requestApiPostData),
/* harmony export */   requestApiPostNoContent: () => (/* binding */ requestApiPostNoContent),
/* harmony export */   requestApiPut: () => (/* binding */ requestApiPut)
/* harmony export */ });
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../errors/BacklogError */ "./src/errors/BacklogError.ts");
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
        throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_1__.BacklogError(`Param ${String(key)} not found: ${path}`);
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
function createInternalOption(options) {
    const internal = {
        endpoint: v2path(options.path),
    };
    return internal;
}
function requestApiGet(options) {
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.get({
        path: api_path,
        query: param,
        context: options.context,
        internal: createInternalOption(options),
    });
}
function requestApiGetFile(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.config);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.path);
    const request = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    return request.getFile({
        path: createApiPath(options, []),
        context: options.context,
        internal: {
            endpoint: v2path(options.path),
        },
    });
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
    return request.post({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.post({
        path: api_path,
        query: undefined,
        body: options.params,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.postNoContent({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.put({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.patch({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.delete({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
}
function createUploadParam(options) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.params);
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.params.contents);
    let contents = options.params.contents;
    let filename = options.params.filename;
    if (contents instanceof File) {
        if (!filename) {
            filename = contents.name;
        }
    }
    else if (contents instanceof Blob) {
        // NOP
    }
    else {
        contents = new Blob([contents], { type: "text/plain" });
    }
    return {
        contents,
        filename,
    };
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

/***/ "./src/api/BacklogDataValidator.ts":
/*!*****************************************!*\
  !*** ./src/api/BacklogDataValidator.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogDataValidator: () => (/* binding */ BacklogDataValidator)
/* harmony export */ });
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

class BacklogDataValidator {
    constructor(options) {
        this.options = options;
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.response);
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.validate);
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.validate.entity_type_key);
    }
    getEntityMetadata() {
        const meta = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogMetadata");
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(meta);
        const metadata = meta.getEntityMetadata(this.options.validate.entity_type_key);
        return metadata;
    }
    validate(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const errors = this._validate(options);
            return {
                isValid: errors.length === 0,
                errors: errors,
            };
        });
    }
    _validate(options) {
        const errors = [];
        const metadata = this.getEntityMetadata();
        const data = this.options.response.data();
        const type_info_list = metadata.getAllTypeInfo();
        if (type_info_list.length === 0) {
            errors.push({
                message: `Entity Metadata Not Found: ${metadata.getTypeName()}`,
            });
        }
        const unset = (arr) => {
            const dup = {};
            Object.keys(arr).forEach((key, _) => {
                if (Array.isArray(arr[key])) {
                    if (arr[key].length === 0) {
                        return;
                    }
                }
                dup[key] = arr[key];
            });
            return dup;
        };
        const checkMessage = (d) => {
            const msgs = [];
            for (const type_info of type_info_list) {
                const c = type_info.matchTypeDetail(d);
                if (options === null || options === void 0 ? void 0 : options.strict) {
                    if (c.matchStrict) {
                        return [];
                    }
                }
                else {
                    if (c.match) {
                        return [];
                    }
                }
                msgs.push(c);
            }
            return msgs
                .map((v) => {
                return {
                    extraKeys: v.extraKeys,
                    missingKeys: v.missingKeys,
                    differenceKeys: v.differenceKeys,
                };
            })
                .map((v) => unset(v));
        };
        if (typeof data === "object") {
            if (metadata.isArrayType()) {
                if (Array.isArray(data)) {
                    for (let index = 0; index < data.length; index++) {
                        const d = data[index];
                        const msgs = checkMessage(d);
                        errors.push(...msgs.map((v) => {
                            return Object.assign({ message: `${metadata.getTypeName()}[${index}]` }, v);
                        }));
                    }
                }
                else {
                    errors.push({
                        message: `Response Data is expected to be of type "Array", but got "${typeof data}"`,
                    });
                }
            }
            else {
                errors.push(...checkMessage(data).map((v) => {
                    return Object.assign({ message: `${metadata.getTypeName()}` }, v);
                }));
            }
        }
        else {
            errors.push({
                message: `Response Data is expected to be of type "Object", but got "${typeof data}"`,
            });
        }
        return errors;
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
    constructor(options) {
        this.options = options;
        this.ok = options.response.ok;
        this.headers = options.response.headers;
    }
    getStatus() {
        return this.options.response.status;
    }
    getHeader(name) {
        return this.options.response.headers.get(name) || "";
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
    get(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options: opt, } = yield this.request({
                method: "GET",
                path: options.path,
                query: options.query,
                context: options.context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse(Object.assign(Object.assign({}, this.createInternal("GET", options)), {
                request: { url, options: opt },
                response,
                data: t,
            }));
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
    getFile(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options: opt, } = yield this.request({
                method: "GET",
                path: options.path,
                context: options.context,
            });
            const f = new _BacklogResponseFile__WEBPACK_IMPORTED_MODULE_3__.BacklogResponseFile({
                response: response,
            });
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse(Object.assign(Object.assign({}, this.createInternal("GET", options)), {
                request: { url, options: opt },
                response,
                data: f,
            }));
        });
    }
    post(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options: opt, } = yield this.request({
                method: "POST",
                path: options.path,
                query: options.query,
                body: options.body,
                context: options.context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse(Object.assign(Object.assign({}, this.createInternal("POST", options)), {
                request: { url, options: opt },
                response,
                data: t,
            }));
        });
    }
    postNoContent(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options: opt, } = yield this.request({
                method: "POST",
                path: options.path,
                query: options.query,
                body: options.body,
                context: options.context,
            });
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse(Object.assign(Object.assign({}, this.createInternal("POST", options)), {
                request: { url, options: opt },
                response,
                data: new _BacklogResponseNoContent__WEBPACK_IMPORTED_MODULE_4__.BacklogResponseNoContent({ response }),
            }));
        });
    }
    put(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options: opt, } = yield this.request({
                method: "PUT",
                path: options.path,
                query: options.query,
                body: options.body,
                context: options.context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse(Object.assign(Object.assign({}, this.createInternal("PUT", options)), {
                request: { url, options: opt },
                response,
                data: t,
            }));
        });
    }
    patch(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options: opt, } = yield this.request({
                method: "PATCH",
                path: options.path,
                query: options.query,
                body: options.body,
                context: options.context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse(Object.assign(Object.assign({}, this.createInternal("PATCH", options)), {
                request: { url, options: opt },
                response,
                data: t,
            }));
        });
    }
    delete(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const { response, url, options: opt, } = yield this.request({
                method: "DELETE",
                path: options.path,
                query: options.query,
                body: options.body,
                context: options.context,
            });
            const t = yield this.convertJson(response);
            return new _BacklogResponse__WEBPACK_IMPORTED_MODULE_1__.BacklogResponse(Object.assign(Object.assign({}, this.createInternal("DELETE", options)), {
                request: { url, options: opt },
                response,
                data: t,
            }));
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
            if (!(typeof data === "object")) {
                throw new _errors_BacklogApiUnexpectedError__WEBPACK_IMPORTED_MODULE_2__.BacklogApiUnexpectedError({ response: res });
            }
            if (data == null) {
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
    createInternal(method, options) {
        return {
            spec: {
                endpoint: options.internal.endpoint,
                method: method,
            },
        };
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
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../errors/BacklogError */ "./src/errors/BacklogError.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");


class BacklogResponse {
    constructor(options) {
        this.options = options;
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options);
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.request);
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.response);
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(options.spec);
    }
    data() {
        return this.options.data;
    }
    getResponse() {
        return this.options.response;
    }
    validator() {
        const spec = this.getSpec();
        return (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogDataValidator", {
            response: this,
            validate: {
                entity_type_key: spec.getEntityTypeKey(),
            },
        });
    }
    getSpec() {
        const meta = (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)("BacklogMetadata");
        (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.assert)(meta);
        if (this.options.spec.endpoint && this.options.spec.method) {
            const spec = meta.getApiSpec(this.options.spec.endpoint, this.options.spec.method);
            if (spec) {
                return spec;
            }
        }
        throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_1__.BacklogError("Api Spec Metadata Not Found");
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
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   metadata: () => (/* reexport module object */ _metadata__WEBPACK_IMPORTED_MODULE_0__)
/* harmony export */ });
/* harmony import */ var _metadata__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./metadata */ "./src/contracts/utils/metadata/index.ts");




/***/ }),

/***/ "./src/contracts/utils/metadata/index.ts":
/*!***********************************************!*\
  !*** ./src/contracts/utils/metadata/index.ts ***!
  \***********************************************/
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
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../errors/BacklogError */ "./src/errors/BacklogError.ts");

/**
 * Get List of Groups グループ一覧の取得
 *
 * Returns list of groups.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get List of Teams.
 */
function getListOfGroups(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("not supported.");
}
/**
 * Add Group グループの追加
 *
 * Adds new group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Add Team.
 */
function addGroup(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("not supported.");
}
/**
 * Get Group グループ情報の取得
 *
 * Returns information about group.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Team.
 */
function getGroup(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Update Group グループ情報の更新
 *
 * Updates information about group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Update Team.
 */
function updateGroup(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Delete Group グループの削除
 *
 * Deletes group. You can’t use this API at new plan space.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Delete Team.
 */
function deleteGroup(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Get Project Group List プロジェクトグループ一覧の取得
 *
 * Returns list of project groups.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Project Team List.
 */
function getProjectGroupList(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Add Project Group プロジェクトグループの追加
 *
 * Add group to project.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Add Project Team.
 */
function addProjectGroup(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Delete Project Group プロジェクトグループの削除
 *
 * Removes a group from the project.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Delete Project Team.
 */
function deleteProjectGroup(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Get Group Icon グループアイコンの取得
 *
 * Downloads group icon.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Team Icon.
 */
function getGroupIcon(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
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
 * Get Issue Participant List 課題の参加者一覧の取得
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
 * Get List of Linked Shared Files 課題共有ファイル一覧の取得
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
        params: undefined,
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
/* harmony import */ var _api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/BacklogApiEndpoint */ "./src/api/BacklogApiEndpoint.ts");
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../errors/BacklogError */ "./src/errors/BacklogError.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");



/**
 * Get Status List 状態一覧の取得
 *
 * Returns list of statuses.
 *
 * @deprecated This API has been deprecated and is no longer recommended for use. Please replace it with Get Status List of Project.
 */
function getStatusList(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("not supported.");
}
/**
 * Get Status List of Project プロジェクトの状態一覧の取得
 *
 * Returns list of status in the project.
 */
function getStatusListOfProject(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
        config,
        path: "priorities",
        params: undefined,
        context,
    });
}
/**
 * Get Resolution List 完了理由一覧の取得
 *
 * Returns list of resolutions.
 */
function getResolutionList(config, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
        config,
        path: "resolutions",
        params: undefined,
        context,
    });
}
/**
 * Get Project List プロジェクト一覧の取得
 *
 * Returns list of projects.
 */
function getProjectList(config, params, context) {
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGetFile)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    // TODO: unconfirmed
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiDelete)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPost)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiPatch)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiDelete)({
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
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Add Custom Field カスタム属性の追加
 *
 * Adds new Custom Field to the project.
 */
function addCustomField(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Update Custom Field カスタム属性の更新
 *
 * Updates Custom Field.
 */
function updateCustomField(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Delete Custom Field カスタム属性の削除
 *
 * Deletes Custom Field.
 */
function deleteCustomField(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Add List Item for List Type Custom Field 選択リストカスタム属性のリスト項目の追加
 *
 * Adds new list item for list type custom field.
 * Only administrator can call this API if the option “Add items in adding or editing issues” is disabled in settings.
 * Calling API fails if specified custom field’s type is not a list.
 */
function addListItemForListTypeCustomField(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Update List Item for List Type Custom Field 選択リストカスタム属性のリスト項目の更新
 *
 * Updates list item for list type custom field. Calling API fails if specified custom field’s type is not a list.
 */
function updateListItemForListTypeCustomField(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Delete List Item for List Type Custom Field 選択リストカスタム属性のリスト項目の削除
 *
 * Deletes list item for list type custom field. Calling API fails if specified custom field’s type is not a list.
 */
function deleteListItemForListTypeCustomField(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError("Method not implemented.");
}
/**
 * Get List of Shared Files 共有ファイル一覧の取得
 *
 * Gets list of Shared Files.
 */
function getListOfSharedFiles(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGetFile)({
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_1__.assert)(params);
    return (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_2__.requestApiGet)({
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
        params: undefined,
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
        params: undefined,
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
        params: undefined,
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
        params: undefined,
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
        params: undefined,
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
    const { contents, filename } = (0,_api_BacklogApiEndpoint__WEBPACK_IMPORTED_MODULE_0__.createUploadParam)({ params });
    data.append("file", contents, filename);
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
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../errors/BacklogError */ "./src/errors/BacklogError.ts");
/* harmony import */ var _utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/BacklogUtil */ "./src/utils/BacklogUtil.ts");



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
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_1__.BacklogError("not supported.");
}
/**
 * Get Team チーム情報の取得
 *
 * Returns information about team.
 */
function getTeam(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_2__.assert)(params);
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
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_1__.BacklogError("not supported.");
}
/**
 * Delete Team チームの削除
 *
 * Deletes team. You can’t use this API at new plan space.
 *
 */
function deleteTeam(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_1__.BacklogError("not supported.");
}
/**
 * Get Team Icon チームアイコンの取得
 *
 * Downloads team icon.
 */
function getTeamIcon(config, params, context) {
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_2__.assert)(params);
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_2__.assert)(params);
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_2__.assert)(params);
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
    (0,_utils_BacklogUtil__WEBPACK_IMPORTED_MODULE_2__.assert)(params);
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
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../errors/BacklogError */ "./src/errors/BacklogError.ts");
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
        params: undefined,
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
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_2__.BacklogError("not supported.");
}
/**
 * Update User ユーザーの更新
 *
 * Updates information about user. You can’t use this API at new plan space.
 *
 */
function updateUser(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_2__.BacklogError("not supported.");
}
/**
 * Delete User ユーザーの削除
 *
 * Deletes user from the space. You can’t use this API at new plan space.
 *
 */
function deleteUser(config, params, context) {
    throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_2__.BacklogError("not supported.");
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
        params: undefined,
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
 * Get Webhook Webhookの取得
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
/* harmony import */ var _BacklogError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogError */ "./src/errors/BacklogError.ts");

class BacklogApiAbortError extends _BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError {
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
/* harmony import */ var _BacklogError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogError */ "./src/errors/BacklogError.ts");

class BacklogApiBaseError extends _BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError {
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
/* harmony import */ var _BacklogError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogError */ "./src/errors/BacklogError.ts");

class BacklogAssertionError extends _BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError {
}


/***/ }),

/***/ "./src/errors/BacklogError.ts":
/*!************************************!*\
  !*** ./src/errors/BacklogError.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogError: () => (/* binding */ BacklogError)
/* harmony export */ });
class BacklogError extends Error {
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
/* harmony import */ var _api_BacklogAuthRequestResolver__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../api/BacklogAuthRequestResolver */ "./src/api/BacklogAuthRequestResolver.ts");
/* harmony import */ var _api_BacklogDataValidator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/BacklogDataValidator */ "./src/api/BacklogDataValidator.ts");
/* harmony import */ var _api_BacklogHttpResponse__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/BacklogHttpResponse */ "./src/api/BacklogHttpResponse.ts");
/* harmony import */ var _api_BacklogRequest__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../api/BacklogRequest */ "./src/api/BacklogRequest.ts");
/* harmony import */ var _BacklogHttpFetcher__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BacklogHttpFetcher */ "./src/utils/BacklogHttpFetcher.ts");
/* harmony import */ var _BacklogUtil__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./BacklogUtil */ "./src/utils/BacklogUtil.ts");
/* harmony import */ var _metadata_BacklogMetadata__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./metadata/BacklogMetadata */ "./src/utils/metadata/BacklogMetadata.ts");







function initBacklogService(container) {
    bind(container, "BacklogDataValidator", _api_BacklogDataValidator__WEBPACK_IMPORTED_MODULE_0__.BacklogDataValidator);
    bind(container, "BacklogHttpFetcher", _BacklogHttpFetcher__WEBPACK_IMPORTED_MODULE_1__.BacklogHttpFetcher);
    bind(container, "BacklogHttpResponse", _api_BacklogHttpResponse__WEBPACK_IMPORTED_MODULE_2__.BacklogHttpResponse);
    bind(container, "BacklogMetadata", _metadata_BacklogMetadata__WEBPACK_IMPORTED_MODULE_3__.BacklogMetadata);
    bind(container, "BacklogRequest", _api_BacklogRequest__WEBPACK_IMPORTED_MODULE_4__.BacklogRequest, {
        // request_resolver: () => container.resolve("BacklogRequestResolver"),
        fetcher: () => (0,_BacklogUtil__WEBPACK_IMPORTED_MODULE_5__.resolveBacklogContainer)("BacklogHttpFetcher"),
    });
    bind(container, "BacklogRequestResolver", _api_BacklogAuthRequestResolver__WEBPACK_IMPORTED_MODULE_6__.BacklogAuthRequestResolver);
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
/* harmony export */   loadBacklogMetadata: () => (/* binding */ loadBacklogMetadata),
/* harmony export */   parseHttpContentType: () => (/* binding */ parseHttpContentType),
/* harmony export */   parseHttpWWWAuthenticate: () => (/* binding */ parseHttpWWWAuthenticate),
/* harmony export */   resolveBacklogContainer: () => (/* binding */ resolveBacklogContainer)
/* harmony export */ });
/* harmony import */ var _errors_BacklogAssertionError__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../errors/BacklogAssertionError */ "./src/errors/BacklogAssertionError.ts");
/* harmony import */ var _di_BacklogInstantiation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./di/BacklogInstantiation */ "./src/utils/di/BacklogInstantiation.ts");
/* harmony import */ var _metadata_loader_MetaLoader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./metadata/loader/MetaLoader */ "./src/utils/metadata/loader/MetaLoader.ts");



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
function loadBacklogMetadata() {
    (0,_metadata_loader_MetaLoader__WEBPACK_IMPORTED_MODULE_2__.loadMetadata)();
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
/* harmony import */ var _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../errors/BacklogError */ "./src/errors/BacklogError.ts");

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
            throw new _errors_BacklogError__WEBPACK_IMPORTED_MODULE_0__.BacklogError(`Class ${className} not found`);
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
/* harmony export */   loadBacklogMetadata: () => (/* reexport safe */ _BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.loadBacklogMetadata),
/* harmony export */   resolveBacklogContainer: () => (/* reexport safe */ _BacklogUtil__WEBPACK_IMPORTED_MODULE_0__.resolveBacklogContainer)
/* harmony export */ });
/* harmony import */ var _BacklogUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogUtil */ "./src/utils/BacklogUtil.ts");



/***/ }),

/***/ "./src/utils/metadata/BacklogApiSpec.ts":
/*!**********************************************!*\
  !*** ./src/utils/metadata/BacklogApiSpec.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogApiSpec: () => (/* binding */ BacklogApiSpec)
/* harmony export */ });
/* harmony import */ var _BacklogMetaUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BacklogMetaUtil */ "./src/utils/metadata/BacklogMetaUtil.ts");

class BacklogApiSpec {
    constructor(info) {
        this.info = info;
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        const path = this.info.entity_path;
        this.entity_key = (0,_BacklogMetaUtil__WEBPACK_IMPORTED_MODULE_0__.getMetaTypeKey)(path);
    }
    getEntityTypeKey() {
        return this.entity_key;
    }
}


/***/ }),

/***/ "./src/utils/metadata/BacklogEntityMetadata.ts":
/*!*****************************************************!*\
  !*** ./src/utils/metadata/BacklogEntityMetadata.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogEntityMetadata: () => (/* binding */ BacklogEntityMetadata)
/* harmony export */ });
class BacklogEntityMetadata {
    constructor(key, type_name, type_info_list) {
        this.key = key;
        this.type_name = type_name;
        this.type_info_list = type_info_list;
    }
    isArrayType() {
        return this.key.isArrayType();
    }
    isUnionType() {
        return 2 <= this.type_info_list.length;
    }
    getPath() {
        return this.key.getMetaDataPath();
    }
    getTypeName() {
        return this.type_name;
    }
    validate(value, options) {
        if (this.isArrayType()) {
            if ((options === null || options === void 0 ? void 0 : options.strict) && !Array.isArray(value)) {
                return false;
            }
            if (Array.isArray(value)) {
                for (const d of value) {
                    if (!this.matchType(d, options)) {
                        return false;
                    }
                }
                return true;
            }
        }
        return this.matchType(value, options);
    }
    matchType(value, options) {
        for (const type_info of this.type_info_list) {
            if (type_info.matchType(value, options)) {
                return true;
            }
        }
        return false;
    }
    getTypeInfo(value, options) {
        return this.type_info_list.filter((v) => v.matchType(value, options));
    }
    getAllTypeInfo() {
        return [...this.type_info_list];
    }
}


/***/ }),

/***/ "./src/utils/metadata/BacklogMetaUtil.ts":
/*!***********************************************!*\
  !*** ./src/utils/metadata/BacklogMetaUtil.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getMetaTypeKey: () => (/* binding */ getMetaTypeKey)
/* harmony export */ });
/* harmony import */ var _MetaTypeKey__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./MetaTypeKey */ "./src/utils/metadata/MetaTypeKey.ts");

const getMetaTypeKey = (path) => {
    return new _MetaTypeKey__WEBPACK_IMPORTED_MODULE_0__.MetaTypeKey(path);
};


/***/ }),

/***/ "./src/utils/metadata/BacklogMetadata.ts":
/*!***********************************************!*\
  !*** ./src/utils/metadata/BacklogMetadata.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BacklogMetadata: () => (/* binding */ BacklogMetadata)
/* harmony export */ });
/* harmony import */ var _metadata_ApiSpec__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../_metadata/ApiSpec */ "./src/_metadata/ApiSpec.ts");
/* harmony import */ var _metadata_PropertyInfoMap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../_metadata/PropertyInfoMap */ "./src/_metadata/PropertyInfoMap.ts");
/* harmony import */ var _BacklogApiSpec__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BacklogApiSpec */ "./src/utils/metadata/BacklogApiSpec.ts");
/* harmony import */ var _BacklogEntityMetadata__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BacklogEntityMetadata */ "./src/utils/metadata/BacklogEntityMetadata.ts");
/* harmony import */ var _MetaTypeKey__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./MetaTypeKey */ "./src/utils/metadata/MetaTypeKey.ts");





class BacklogMetadata {
    getEntityMetadata(key) {
        const meta = (0,_metadata_PropertyInfoMap__WEBPACK_IMPORTED_MODULE_0__.getEntityPropertyMetadata)();
        const prop = meta.getEntityProperty(key.getMetaDataPath());
        if (!prop) {
            return this.createEmptyEntityMetadata(key);
        }
        const type_info_list = meta.createMetadataTypeInfo(prop.type_info_list);
        return new _BacklogEntityMetadata__WEBPACK_IMPORTED_MODULE_1__.BacklogEntityMetadata(key, prop.type_name, type_info_list);
    }
    createEmptyEntityMetadata(key) {
        return new _BacklogEntityMetadata__WEBPACK_IMPORTED_MODULE_1__.BacklogEntityMetadata(key !== null && key !== void 0 ? key : new _MetaTypeKey__WEBPACK_IMPORTED_MODULE_2__.MetaTypeKey(""), "", []);
    }
    getApiSpec(endpoint, method) {
        const meta = (0,_metadata_ApiSpec__WEBPACK_IMPORTED_MODULE_3__.getApiSpecMetadata)();
        const spec = meta.getApiSpec(endpoint, method);
        if (!spec) {
            return undefined;
        }
        const api_spec_info = meta.createMetadataApiSpecInfo(spec);
        return new _BacklogApiSpec__WEBPACK_IMPORTED_MODULE_4__.BacklogApiSpec(api_spec_info);
    }
}


/***/ }),

/***/ "./src/utils/metadata/MetaTypeKey.ts":
/*!*******************************************!*\
  !*** ./src/utils/metadata/MetaTypeKey.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MetaTypeKey: () => (/* binding */ MetaTypeKey)
/* harmony export */ });
class MetaTypeKey {
    constructor(path) {
        this.path = path;
        this._dummy = null;
    }
    isArrayType() {
        return this.path.endsWith("[]");
    }
    getMetaDataPath() {
        return this.path.replace(/\[\]$/, "");
    }
}


/***/ }),

/***/ "./src/utils/metadata/MetadataApiSpecInfo.ts":
/*!***************************************************!*\
  !*** ./src/utils/metadata/MetadataApiSpecInfo.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MetadataApiSpecInfo: () => (/* binding */ MetadataApiSpecInfo)
/* harmony export */ });
class MetadataApiSpecInfo {
    constructor(options) {
        this.options = options;
    }
    get doc_url() {
        return this.options.doc_url;
    }
    get name() {
        return this.options.name;
    }
    get title() {
        return this.options.title;
    }
    get role() {
        return [...this.options.role];
    }
    get method() {
        return this.options.method;
    }
    get endpoint() {
        return this.options.endpoint;
    }
    get deprecated() {
        return this.options.deprecated;
    }
    get entity_path() {
        return this.options.entity_path;
    }
}


/***/ }),

/***/ "./src/utils/metadata/MetadataPropertyInfo.ts":
/*!****************************************************!*\
  !*** ./src/utils/metadata/MetadataPropertyInfo.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MetadataPropertyInfo: () => (/* binding */ MetadataPropertyInfo)
/* harmony export */ });
class MetadataPropertyInfo {
    constructor(name, types, optional) {
        this.name = name;
        this.types = types;
        this.optional = optional;
    }
    getName() {
        return this.name;
    }
    isOptional() {
        return this.optional;
    }
    matchProperty(value) {
        for (const type of this.types) {
            if (type.matchType(value)) {
                return true;
            }
        }
        return false;
    }
    toString() {
        return `${String(this.name)}${this.isOptional() ? "?" : ""}: ${this.types.join("|")}`;
    }
}


/***/ }),

/***/ "./src/utils/metadata/MetadataPropertyInfoTypeType.ts":
/*!************************************************************!*\
  !*** ./src/utils/metadata/MetadataPropertyInfoTypeType.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MetadataPropertyInfoTypeType: () => (/* binding */ MetadataPropertyInfoTypeType)
/* harmony export */ });
class MetadataPropertyInfoTypeType {
    constructor(type) {
        this.type = type;
    }
    matchType(value) {
        switch (this.type) {
            case "unknown":
                // any
                return true;
            case "null":
                return value === null;
            case "undefined":
                return value === undefined;
            case "boolean":
                return typeof value === "boolean";
            case "number":
                return typeof value === "number";
            case "string":
                return typeof value === "string";
            case "array":
                return Array.isArray(value);
            case "object":
                return typeof value === "object";
        }
    }
    toString() {
        return this.type;
    }
}


/***/ }),

/***/ "./src/utils/metadata/MetadataTypeInfo.ts":
/*!************************************************!*\
  !*** ./src/utils/metadata/MetadataTypeInfo.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MetadataTypeInfo: () => (/* binding */ MetadataTypeInfo)
/* harmony export */ });
//
class MetadataTypeInfo {
    constructor(properties) {
        this.properties = properties;
        this.props = new Map(this.properties.map((v) => [String(v.getName()), v]));
    }
    matchType(value, options) {
        const match = this.matchTypeDetail(value);
        if (options === null || options === void 0 ? void 0 : options.strict) {
            return match.matchStrict;
        }
        return match.match;
    }
    matchTypeDetail(value) {
        // const defkeys = this.properties.map((v) => `${String(v.getName())}`);
        if (value == null || typeof value !== "object") {
            return {
                match: false,
                matchStrict: false,
                extraKeys: [],
                missingKeys: Array.from(this.props.keys()),
                differenceKeys: [],
            };
        }
        const extra_keys = new Set();
        const missing_keys = new Set();
        const difference_keys = [];
        const all_keys = new Set([
            ...this.props.keys(),
            ...Object.keys(value),
        ]);
        for (const datakey of all_keys) {
            const prop = this.props.get(datakey);
            if (!prop) {
                extra_keys.add(datakey);
                continue;
            }
            if (!(datakey in value)) {
                if (!prop.isOptional()) {
                    missing_keys.add(datakey);
                }
                continue;
            }
            const val = value[datakey];
            if (prop.matchProperty(val)) {
                continue;
            }
            difference_keys.push({
                key: datakey,
                expected: `${prop}`,
                actual: val,
            });
        }
        return {
            match: missing_keys.size === 0 && difference_keys.length === 0,
            matchStrict: missing_keys.size === 0 &&
                extra_keys.size === 0 &&
                difference_keys.length === 0,
            extraKeys: Array.from(extra_keys),
            missingKeys: Array.from(missing_keys),
            differenceKeys: difference_keys,
        };
    }
    getPropertyInfoByName(prop_name) {
        for (const element of this.properties) {
            if (`${String(element.getName())}` === `${String(prop_name)}`) {
                return element;
            }
        }
        return undefined;
    }
}


/***/ }),

/***/ "./src/utils/metadata/loader/LoadApiSpecList.ts":
/*!******************************************************!*\
  !*** ./src/utils/metadata/loader/LoadApiSpecList.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadApiSpecList: () => (/* binding */ loadApiSpecList)
/* harmony export */ });
/* harmony import */ var _metadata_ApiSpecList__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../_metadata/ApiSpecList */ "./src/_metadata/ApiSpecList.ts");

let init = false;
function loadApiSpecList() {
    if (init) {
        return;
    }
    init = true;
    (0,_metadata_ApiSpecList__WEBPACK_IMPORTED_MODULE_0__.loadMetaData)();
}


/***/ }),

/***/ "./src/utils/metadata/loader/LoadEntityPropertyMap.ts":
/*!************************************************************!*\
  !*** ./src/utils/metadata/loader/LoadEntityPropertyMap.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadEntityPropertyMap: () => (/* binding */ loadEntityPropertyMap)
/* harmony export */ });
/* harmony import */ var _metadata_EntityPropertyMap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../_metadata/EntityPropertyMap */ "./src/_metadata/EntityPropertyMap.ts");

let init = false;
function loadEntityPropertyMap() {
    if (init) {
        return;
    }
    init = true;
    (0,_metadata_EntityPropertyMap__WEBPACK_IMPORTED_MODULE_0__.loadMetaData)();
}


/***/ }),

/***/ "./src/utils/metadata/loader/MetaLoader.ts":
/*!*************************************************!*\
  !*** ./src/utils/metadata/loader/MetaLoader.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadMetadata: () => (/* binding */ loadMetadata)
/* harmony export */ });
/* harmony import */ var _LoadApiSpecList__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./LoadApiSpecList */ "./src/utils/metadata/loader/LoadApiSpecList.ts");
/* harmony import */ var _LoadEntityPropertyMap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./LoadEntityPropertyMap */ "./src/utils/metadata/loader/LoadEntityPropertyMap.ts");


function loadMetadata() {
    (0,_LoadEntityPropertyMap__WEBPACK_IMPORTED_MODULE_0__.loadEntityPropertyMap)();
    (0,_LoadApiSpecList__WEBPACK_IMPORTED_MODULE_1__.loadApiSpecList)();
}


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