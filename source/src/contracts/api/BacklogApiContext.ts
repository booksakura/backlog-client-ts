export interface BacklogApiContext {
	headers?: Headers;
	mode?: "cors" | "no-cors" | "same-origin";
	abortSignal?: AbortSignal;
}