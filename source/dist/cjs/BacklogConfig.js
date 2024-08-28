"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogConfig = void 0;
class BacklogConfig {
    options;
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
exports.BacklogConfig = BacklogConfig;
//# sourceMappingURL=BacklogConfig.js.map