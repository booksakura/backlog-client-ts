import type { BacklogDataVerifier } from "./BacklogDataVerifier";
import type { BacklogHttpResponse } from "./BacklogHttpResponse";

export interface BacklogResponse<T extends object> {
	data(): T;
	getResponse(): BacklogHttpResponse;
	verifier(): BacklogDataVerifier<T>;
}
