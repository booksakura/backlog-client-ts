"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogHttpResponse = void 0;
const BacklogUtil_1 = require("../utils/BacklogUtil");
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
        return (0, BacklogUtil_1.parseHttpWWWAuthenticate)(this.getHeader("www-authenticate"));
    }
    getContentType() {
        return (0, BacklogUtil_1.parseHttpContentType)(this.getHeader("content-type"));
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
exports.BacklogHttpResponse = BacklogHttpResponse;
//# sourceMappingURL=BacklogHttpResponse.js.map