export interface BacklogApiContext {
	requestOptions?: {
		headers?: Headers | [string, string][];
		mode?: "cors" | "no-cors" | "same-origin";
		signal?: AbortSignal;
	};
}
