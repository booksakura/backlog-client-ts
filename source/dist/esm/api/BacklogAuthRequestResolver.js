import { joinUrlPath } from "../utils/BacklogUtil";
export class BacklogAuthRequestResolver {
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
        url.pathname = joinUrlPath(url.pathname, path);
        if (query) {
            query.forEach((value, key) => {
                url.searchParams.append(key, value);
            });
        }
        return url;
    }
}
//# sourceMappingURL=BacklogAuthRequestResolver.js.map