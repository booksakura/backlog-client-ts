import { parseHttpContentType, parseHttpWWWAuthenticate, } from "../utils/BacklogUtil";
export class BacklogHttpResponse {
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
        return parseHttpWWWAuthenticate(this.getHeader("www-authenticate"));
    }
    getContentType() {
        return parseHttpContentType(this.getHeader("content-type"));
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
//# sourceMappingURL=BacklogHttpResponse.js.map