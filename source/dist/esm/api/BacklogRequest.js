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
    options;
    request_resolver;
    fetcher;
    constructor(options) {
        this.options = options;
        assert(this.options);
        this.request_resolver =
            this.options.request_resolver ??
                resolveBacklogContainer("BacklogRequestResolver", {
                    config: this.options.config,
                });
        assert(this.request_resolver);
        this.fetcher =
            this.options.fetcher ?? resolveBacklogContainer("BacklogHttpFetcher");
        assert(this.fetcher);
    }
    async get(options) {
        const { response, url, options: opt, } = await this.request({
            method: "GET",
            path: options.path,
            query: options.query,
            context: options.context,
        });
        const t = await this.convertJson(response);
        return new BacklogResponseImpl({
            ...this.createInternal("GET", options),
            ...{
                request: { url, options: opt },
                response,
                data: t,
            },
        });
    }
    async convertJson(res) {
        const content_type = res.getContentType();
        if (content_type.mediaType !== "application/json") {
            throw new BacklogApiUnexpectedError({ response: res });
        }
        return (await res.json());
    }
    async getFile(options) {
        const { response, url, options: opt, } = await this.request({
            method: "GET",
            path: options.path,
            context: options.context,
        });
        const f = new BacklogResponseFileImpl({
            response: response,
        });
        return new BacklogResponseImpl({
            ...this.createInternal("GET", options),
            ...{
                request: { url, options: opt },
                response,
                data: f,
            },
        });
    }
    async post(options) {
        const { response, url, options: opt, } = await this.request({
            method: "POST",
            path: options.path,
            query: options.query,
            body: options.body,
            context: options.context,
        });
        const t = await this.convertJson(response);
        return new BacklogResponseImpl({
            ...this.createInternal("POST", options),
            ...{
                request: { url, options: opt },
                response,
                data: t,
            },
        });
    }
    async postNoContent(options) {
        const { response, url, options: opt, } = await this.request({
            method: "POST",
            path: options.path,
            query: options.query,
            body: options.body,
            context: options.context,
        });
        return new BacklogResponseImpl({
            ...this.createInternal("POST", options),
            ...{
                request: { url, options: opt },
                response,
                data: new BacklogResponseNoContentImpl({ response }),
            },
        });
    }
    async put(options) {
        const { response, url, options: opt, } = await this.request({
            method: "PUT",
            path: options.path,
            query: options.query,
            body: options.body,
            context: options.context,
        });
        const t = await this.convertJson(response);
        return new BacklogResponseImpl({
            ...this.createInternal("PUT", options),
            ...{
                request: { url, options: opt },
                response,
                data: t,
            },
        });
    }
    async patch(options) {
        const { response, url, options: opt, } = await this.request({
            method: "PATCH",
            path: options.path,
            query: options.query,
            body: options.body,
            context: options.context,
        });
        const t = await this.convertJson(response);
        return new BacklogResponseImpl({
            ...this.createInternal("PATCH", options),
            ...{
                request: { url, options: opt },
                response,
                data: t,
            },
        });
    }
    async delete(options) {
        const { response, url, options: opt, } = await this.request({
            method: "DELETE",
            path: options.path,
            query: options.query,
            body: options.body,
            context: options.context,
        });
        const t = await this.convertJson(response);
        return new BacklogResponseImpl({
            ...this.createInternal("DELETE", options),
            ...{
                request: { url, options: opt },
                response,
                data: t,
            },
        });
    }
    async request(args) {
        const context_request_option = args?.context?.requestOptions ?? {};
        const base_options = {
            ...(this.options.config.getDefaultRequestOptions() ?? {}),
            ...context_request_option,
            // force overwrites
            ...{
                method: args.method,
                body: args.body,
            },
            // clone Headers object
            ...{
                headers: this.createHeader(context_request_option.headers),
            },
        };
        const { url, options } = this.request_resolver.resolve({
            path: args.path,
            options: base_options,
            query: args.query,
            body: args.body,
        });
        try {
            const response = await this.requestFetch(url, options);
            return { response, url, options };
        }
        catch (e) {
            this.throwError(e, url, options);
        }
    }
    createHeader(context_request_option_headers) {
        if (context_request_option_headers) {
            return cloneHeader(context_request_option_headers);
        }
        const default_request_options = this.options.config.getDefaultRequestOptions() ?? {};
        if (default_request_options.headers) {
            return cloneHeader(default_request_options.headers);
        }
        return new Headers();
    }
    async requestFetch(url, options) {
        const fetch_response = this.fetch(url, options);
        const response = await fetch_response;
        await this.checkStatus(response);
        return response;
    }
    async fetch(url, options) {
        const res = this.fetcher.fetch(url, options);
        return res;
    }
    async checkStatus(res) {
        if (res.ok) {
            return;
        }
        const content_type = res.getContentType();
        if (content_type.mediaType !== "application/json") {
            throw new BacklogApiUnexpectedError({ response: res });
        }
        const data = await res.json();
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
        const { scheme, params } = res.getWWWAuthenticate();
        if (scheme.toLocaleLowerCase() === "bearer" &&
            params.get("error")?.toLocaleLowerCase() === "invalid_token") {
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