"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.watchingitems = exports.changelogs = exports.activities = void 0;
exports.activities = __importStar(require("./activities"));
exports.changelogs = __importStar(require("./changelogs"));
exports.watchingitems = __importStar(require("./watchingitems"));
__exportStar(require("./Activity"), exports);
__exportStar(require("./ActivityProject"), exports);
__exportStar(require("./ApiRateLimit"), exports);
__exportStar(require("./AttachmentFile"), exports);
__exportStar(require("./Category"), exports);
__exportStar(require("./ExternalFileLink"), exports);
__exportStar(require("./index"), exports);
__exportStar(require("./Issue"), exports);
__exportStar(require("./IssueAttachmentFile"), exports);
__exportStar(require("./IssueComment"), exports);
__exportStar(require("./IssueCommentChangeLog"), exports);
__exportStar(require("./IssueCommentCount"), exports);
__exportStar(require("./IssueCommentNotification"), exports);
__exportStar(require("./IssueCount"), exports);
__exportStar(require("./IssueStatus"), exports);
__exportStar(require("./IssueType"), exports);
__exportStar(require("./IssueTypeDetailed"), exports);
__exportStar(require("./Licence"), exports);
__exportStar(require("./Milestone"), exports);
__exportStar(require("./NotificationCount"), exports);
__exportStar(require("./NotificationUnreadCount"), exports);
__exportStar(require("./NulabAccount"), exports);
__exportStar(require("./Priority"), exports);
__exportStar(require("./Project"), exports);
__exportStar(require("./ProjectActivity"), exports);
__exportStar(require("./ProjectDiskUsage"), exports);
__exportStar(require("./ProjectStatus"), exports);
__exportStar(require("./PullRequest"), exports);
__exportStar(require("./PullRequestAttachmentFile"), exports);
__exportStar(require("./PullRequestComment"), exports);
__exportStar(require("./PullRequestCommentChangeLog"), exports);
__exportStar(require("./PullRequestCommentCount"), exports);
__exportStar(require("./PullRequestCommentNotification"), exports);
__exportStar(require("./PullRequestCount"), exports);
__exportStar(require("./PullRequestStatus"), exports);
__exportStar(require("./PullRequestStatusBase"), exports);
__exportStar(require("./RateLimit"), exports);
__exportStar(require("./RecentlyViewedIssue"), exports);
__exportStar(require("./RecentlyViewedProject"), exports);
__exportStar(require("./RecentlyViewedWiki"), exports);
__exportStar(require("./Repository"), exports);
__exportStar(require("./Resolution"), exports);
__exportStar(require("./SharedFile"), exports);
__exportStar(require("./Space"), exports);
__exportStar(require("./SpaceActivity"), exports);
__exportStar(require("./SpaceDiskUsage"), exports);
__exportStar(require("./SpaceDiskUsageDetail"), exports);
__exportStar(require("./SpaceNotification"), exports);
__exportStar(require("./Star"), exports);
__exportStar(require("./StarCount"), exports);
__exportStar(require("./Team"), exports);
__exportStar(require("./User"), exports);
__exportStar(require("./UserActivity"), exports);
__exportStar(require("./UserNotification"), exports);
__exportStar(require("./UserNotificationProject"), exports);
__exportStar(require("./Version"), exports);
__exportStar(require("./WatchingItem"), exports);
__exportStar(require("./WatchingItemCount"), exports);
__exportStar(require("./Webhook"), exports);
__exportStar(require("./Wiki"), exports);
__exportStar(require("./WikiAttachmentFile"), exports);
__exportStar(require("./WikiCount"), exports);
__exportStar(require("./WikiHistory"), exports);
__exportStar(require("./WikiTag"), exports);
//# sourceMappingURL=index.js.map