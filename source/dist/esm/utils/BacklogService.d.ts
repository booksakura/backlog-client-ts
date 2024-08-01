import type { BacklogHttpResponse as BacklogHttpResponseContract } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequest as BacklogRequestContract } from "../contracts/api/BacklogRequest";
import type { BacklogRequestResolver as BacklogRequestResolverContract } from "../contracts/api/BacklogRequestResolver";
import type { BacklogHttpFetcher as BacklogHttpFetcherContract } from "../contracts/utils/BacklogHttpFetcher";
import type { BacklogDIContainer } from "./di/BacklogDIContainer";
export type BacklogClassName = "BacklogHttpFetcher" | "BacklogHttpResponse" | "BacklogRequestResolver" | "BacklogRequest";
export type BindSignature = {
    (className: "BacklogHttpFetcher", dependencies?: object): BacklogHttpFetcherContract;
    (className: "BacklogHttpResponse", dependencies?: object): BacklogHttpResponseContract;
    (className: "BacklogRequestResolver", dependencies?: object): BacklogRequestResolverContract;
    (className: "BacklogRequest", dependencies?: object): BacklogRequestContract;
};
export declare function initBacklogService(container: BacklogDIContainer): void;
