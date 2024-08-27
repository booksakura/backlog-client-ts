"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogHttpResponse = void 0;
const BacklogUtil_1 = require("../utils/BacklogUtil");
class BacklogHttpResponse {
    options;
    ok;
    headers;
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
exports.BacklogHttpResponse = BacklogHttpResponse;
//# sourceMappingURL=BacklogHttpResponse.js.map