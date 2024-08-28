"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogAuthRequestResolver = void 0;
const BacklogUtil_1 = require("../utils/BacklogUtil");
class BacklogAuthRequestResolver {
    options;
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
        url.pathname = (0, BacklogUtil_1.joinUrlPath)(url.pathname, path);
        if (query) {
            query.forEach((value, key) => {
                url.searchParams.append(key, value);
            });
        }
        return url;
    }
}
exports.BacklogAuthRequestResolver = BacklogAuthRequestResolver;
//# sourceMappingURL=BacklogAuthRequestResolver.js.map