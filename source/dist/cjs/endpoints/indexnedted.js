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
exports.params = void 0;
exports.params = __importStar(require("./params/index"));
__exportStar(require("./BacklogActivityApi"), exports);
__exportStar(require("./BacklogGroupApi"), exports);
__exportStar(require("./BacklogIssueApi"), exports);
__exportStar(require("./BacklogLicenseApi"), exports);
__exportStar(require("./BacklogNotificationApi"), exports);
__exportStar(require("./BacklogProjectApi"), exports);
__exportStar(require("./BacklogRepositoryApi"), exports);
__exportStar(require("./BacklogSpaceApi"), exports);
__exportStar(require("./BacklogStarApi"), exports);
__exportStar(require("./BacklogTeamApi"), exports);
__exportStar(require("./BacklogUserApi"), exports);
__exportStar(require("./BacklogWatchingApi"), exports);
__exportStar(require("./BacklogWebhookApi"), exports);
__exportStar(require("./BacklogWikiApi"), exports);
//# sourceMappingURL=indexnedted.js.map