var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { BacklogApiAbortError } from "../errors/BacklogApiAbortError";
import { BacklogApiAuthenticationError } from "../errors/BacklogApiAuthenticationError";
import { BacklogApiAuthenticationInvalidTokenError } from "../errors/BacklogApiAuthenticationInvalidTokenError";
import { BacklogApiAuthenticationTokenExpiredError } from "../errors/BacklogApiAuthenticationTokenExpiredError";
import { BacklogApiError } from "../errors/BacklogApiError";
import { BacklogApiTooManyRequestsError } from "../errors/BacklogApiTooManyRequestsError";
import { BacklogApiUnexpectedError } from "../errors/BacklogApiUnexpectedError";
import { assert, cloneHeader, resolveBacklogContainer, } from "../utils/BacklogUtil";
import { BacklogResponse as BacklogResponseImpl } from "./BacklogResponse";
import { BacklogResponseFile as BacklogResponseFileImpl } from "./BacklogResponseFile";
import { BacklogResponseNoContent as BacklogResponseNoContentImpl } from "./BacklogResponseNoContent";
export class BacklogRequest {
    constructor(options) {
        var _a, _b;
        this.options = options;
        assert(this.options);
        this.request_resolver =
            (_a = this.options.request_resolver) !== null && _a !== void 0 ? _a : resolveBacklogContainer("BacklogRequestResolver", {
                config: this.options.config,
            });
        assert(this.request_resolver);
        this.fetcher =
            (_b = this.options.fetcher) !== null && _b !== void 0 ? _b : resolveBacklogContainer("BacklogHttpFetcher");
        assert(this.fetcher);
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
            return new BacklogResponseImpl(Object.assign(Object.assign({}, this.createInternal("GET", options)), {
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
                throw new BacklogApiUnexpectedError({ response: res });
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
            const f = new BacklogResponseFileImpl({
                response: response,
            });
            return new BacklogResponseImpl(Object.assign(Object.assign({}, this.createInternal("GET", options)), {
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
            return new BacklogResponseImpl(Object.assign(Object.assign({}, this.createInternal("POST", options)), {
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
            return new BacklogResponseImpl(Object.assign(Object.assign({}, this.createInternal("POST", options)), {
                request: { url, options: opt },
                response,
                data: new BacklogResponseNoContentImpl({ response }),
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
            return new BacklogResponseImpl(Object.assign(Object.assign({}, this.createInternal("PUT", options)), {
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
            return new BacklogResponseImpl(Object.assign(Object.assign({}, this.createInternal("PATCH", options)), {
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
            return new BacklogResponseImpl(Object.assign(Object.assign({}, this.createInternal("DELETE", options)), {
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
            return cloneHeader(context_request_option_headers);
        }
        const default_request_options = (_a = this.options.config.getDefaultRequestOptions()) !== null && _a !== void 0 ? _a : {};
        if (default_request_options.headers) {
            return cloneHeader(default_request_options.headers);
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
                throw new BacklogApiUnexpectedError({ response: res });
            }
            const data = yield res.json();
            if (!(typeof data === "object")) {
                throw new BacklogApiUnexpectedError({ response: res });
            }
            if (data == null) {
                throw new BacklogApiUnexpectedError({ response: res });
            }
            if (!("errors" in data)) {
                throw new BacklogApiUnexpectedError({ response: res });
            }
            if (!Array.isArray(data.errors)) {
                throw new BacklogApiUnexpectedError({ response: res });
            }
            if (data.errors.length < 1) {
                throw new BacklogApiUnexpectedError({ response: res });
            }
            const error_list = data.errors;
            if (res.getStatus() === 401) {
                this.throwAuthenticationError(res, error_list);
            }
            if (res.getStatus() === 429) {
                throw new BacklogApiTooManyRequestsError({
                    response: res,
                    error_details: error_list,
                });
            }
            throw new BacklogApiError({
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
                throw new BacklogApiAbortError({ url, options });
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
                throw new BacklogApiAuthenticationTokenExpiredError({
                    response: res,
                    error_details: error_list,
                });
            }
            if (error_description.includes("invalid")) {
                throw new BacklogApiAuthenticationInvalidTokenError({
                    response: res,
                    error_details: error_list,
                });
            }
        }
        throw new BacklogApiAuthenticationError({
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
//# sourceMappingURL=BacklogRequest.js.map