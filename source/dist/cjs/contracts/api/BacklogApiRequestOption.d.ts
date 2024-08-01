export interface BacklogApiRequestOption {
    headers?: Headers;
    mode?: "cors" | "no-cors" | "same-origin";
    signal?: AbortSignal;
    [key: string]: unknown;
}
