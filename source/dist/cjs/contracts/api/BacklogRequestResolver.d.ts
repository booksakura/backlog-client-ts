import type { BacklogRequestBody, BacklogRequestOption } from "./BacklogRequestOption";
export interface RequestData {
    url: URL;
    options: BacklogRequestOption;
}
export interface BacklogRequestResolver {
    resolve(options: {
        path: string;
        options: BacklogRequestOption;
        query?: URLSearchParams;
        body?: BacklogRequestBody;
    }): RequestData;
}
