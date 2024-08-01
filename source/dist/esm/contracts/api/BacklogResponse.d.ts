import type { BacklogHttpResponse } from "./BacklogHttpResponse";
export interface BacklogResponse<T extends object> {
    data(): T;
    getResponse(): BacklogHttpResponse;
}
