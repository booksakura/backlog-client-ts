import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequest as BacklogRequestContract } from "../contracts/api/BacklogRequest";
import type { BacklogRequestBody, BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type { BacklogRequestResolver } from "../contracts/api/BacklogRequestResolver";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { BacklogHttpFetcher } from "../contracts/utils/BacklogHttpFetcher";
import {
	BacklogApiAuthenticationError,
	BacklogApiAuthenticationInvalidTokenError,
	BacklogApiAuthenticationTokenExpiredError,
} from "../error/BacklogApiAuthenticationError";
import {
	BacklogApiError,
	type BacklogApiErrorDetailList,
	BacklogApiTooManyRequestsError,
	BacklogApiUnexpectedError,
} from "../error/BacklogApiError";
import { resolve } from "../utils/BacklogInstantiation";
import { BacklogResponse as BacklogResponseImpl } from "./BacklogResponse";

export class BacklogRequest implements BacklogRequestContract {
	private request_resolver: BacklogRequestResolver;
	private fetcher: BacklogHttpFetcher;
	constructor(
		private options: {
			config: BacklogConfig;
			request_resolver?: BacklogRequestResolver;
			fetcher?: BacklogHttpFetcher;
		},
	) {
		this.request_resolver =
			this.options.request_resolver ??
			resolve<BacklogRequestResolver>("BacklogRequestResolver", {
				config: this.options.config,
			});
		this.fetcher =
			this.options.fetcher ?? resolve<BacklogHttpFetcher>("BacklogHttpFetcher");
	}

	async get<T extends object>(
		path: string,
		query?: URLSearchParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>> {
		const { response, url, options } = await this.request({
			method: "GET",
			path,
			query,
			context,
		});

		const t = await this.convertJson<T>(response);

		return new BacklogResponseImpl({ url, options }, response, t);
	}

	private async convertJson<T extends object>(
		res: BacklogHttpResponse,
	): Promise<T> {
		const content_type = res.getContentType();
		if (content_type.mediaType !== "application/json") {
			throw new BacklogApiUnexpectedError({ response: res });
		}
		return (await res.json()) as T;
	}

	async getFile(
		path: string,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<BacklogHttpResponse>> {
		const { response, url, options } = await this.request({
			method: "GET",
			path,
			context,
		});

		return new BacklogResponseImpl({ url, options }, response, response);
	}

	async post<T extends object>(
		path: string,
		query?: URLSearchParams,
		body?: BacklogRequestBody,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>> {
		const { response, url, options } = await this.request({
			method: "POST",
			path,
			query,
			body,
			context,
		});

		const t = await this.convertJson<T>(response);

		return new BacklogResponseImpl({ url, options }, response, t);
	}

	private async request(args: {
		method: string;
		path: string;
		query?: URLSearchParams;
		body?: BacklogRequestBody;
		context?: BacklogApiContext;
	}): Promise<{
		response: BacklogHttpResponse;
		url: URL;
		options: BacklogRequestOption;
	}> {
		const context = args?.context;
		const base_options: BacklogRequestOption = {
			method: args.method,
			headers: context?.headers
				? new Headers(Array.from(context.headers.entries()))
				: new Headers(),
		};
		base_options.body = args.body;
		if (context) {
			base_options.mode = context.mode;
			base_options.signal = context.abortSignal;
		}

		const { url, options } = this.request_resolver.resolve(
			args.path,
			base_options,
			args.query,
		);

		const response = resolve<BacklogHttpResponse>("BacklogHttpResponse", {
			response: await this.fetch(url, options),
		});

		await this.checkStatus(response);

		return { response, url, options };
	}

	private async fetch(
		url: string | URL,
		options: BacklogRequestOption,
	): Promise<Response> {
		const res = this.fetcher.fetch(url, options);
		return res;
	}

	private async checkStatus(res: BacklogHttpResponse): Promise<void> {
		if (res.ok) {
			return;
		}

		const content_type = res.getContentType();

		if (content_type.mediaType !== "application/json") {
			throw new BacklogApiUnexpectedError({ response: res });
		}

		const data = await res.json();

		if (!(data instanceof Object)) {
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

		const error_list = data.errors as BacklogApiErrorDetailList;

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

	private throwAuthenticationError(
		res: BacklogHttpResponse,
		error_list: BacklogApiErrorDetailList,
	): never {
		const { scheme, params } = res.getWWWAuthenticate();

		if (
			scheme.toLocaleLowerCase() === "bearer" &&
			params.get("error")?.toLocaleLowerCase() === "invalid_token"
		) {
			const error_description = (
				params.get("error_description") || ""
			).toLocaleLowerCase();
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
}
