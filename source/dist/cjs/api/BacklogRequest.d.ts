import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogRequest as BacklogRequestContract } from "../contracts/api/BacklogRequest";
import type { BacklogRequestBody } from "../contracts/api/BacklogRequestOption";
import type { BacklogRequestResolver } from "../contracts/api/BacklogRequestResolver";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { BacklogResponseFile } from "../contracts/api/BacklogResponseFile";
import type { BacklogResponseNoContent } from "../contracts/api/BacklogResponseNoContent";
import type { BacklogHttpFetcher } from "../contracts/utils/BacklogHttpFetcher";
export declare class BacklogRequest implements BacklogRequestContract {
    private options;
    private request_resolver;
    private fetcher;
    constructor(options: {
        config: BacklogConfig;
        request_resolver?: BacklogRequestResolver;
        fetcher?: BacklogHttpFetcher;
    });
    get<T extends object>(path: string, query?: URLSearchParams, context?: BacklogApiContext): Promise<BacklogResponse<T>>;
    private convertJson;
    getFile(path: string, context?: BacklogApiContext): Promise<BacklogResponse<BacklogResponseFile>>;
    post<T extends object>(path: string, query?: URLSearchParams, body?: BacklogRequestBody, context?: BacklogApiContext): Promise<BacklogResponse<T>>;
    postNoContent(path: string, query?: URLSearchParams, body?: BacklogRequestBody, context?: BacklogApiContext): Promise<BacklogResponse<BacklogResponseNoContent>>;
    put<T extends object>(path: string, query?: URLSearchParams, body?: BacklogRequestBody, context?: BacklogApiContext): Promise<BacklogResponse<T>>;
    patch<T extends object>(path: string, query?: URLSearchParams, body?: BacklogRequestBody, context?: BacklogApiContext): Promise<BacklogResponse<T>>;
    delete<T extends object>(path: string, query?: URLSearchParams, body?: BacklogRequestBody, context?: BacklogApiContext): Promise<BacklogResponse<T>>;
    private request;
    private createHeader;
    private requestFetch;
    private fetch;
    private checkStatus;
    private throwError;
    private throwAuthenticationError;
}
