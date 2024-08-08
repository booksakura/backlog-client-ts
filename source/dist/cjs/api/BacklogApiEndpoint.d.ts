import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogRequestBody } from "../contracts/api/BacklogRequestOption";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { BacklogResponseFile } from "../contracts/api/BacklogResponseFile";
import type { BacklogResponseNoContent } from "../contracts/api/BacklogResponseNoContent";
import type { PostAttachmentFileParams } from "../endpoints/params/PostAttachmentFileParams";
export declare function requestApiGet<T extends object, U extends object>(options: {
    config: BacklogConfig;
    path: string;
    params: T | undefined;
    context: BacklogApiContext | undefined;
}): Promise<BacklogResponse<U>>;
export declare function requestApiGetFile<T extends object>(options: {
    config: BacklogConfig;
    path: string;
    params: T | undefined;
    context: BacklogApiContext | undefined;
}): Promise<BacklogResponse<BacklogResponseFile>>;
export declare function requestApiPost<T extends object, U extends object>(options: {
    config: BacklogConfig;
    path: string;
    params: T | undefined;
    context: BacklogApiContext | undefined;
}): Promise<BacklogResponse<U>>;
export declare function requestApiPostData<U extends object>(options: {
    config: BacklogConfig;
    path: string;
    params: BacklogRequestBody;
    context: BacklogApiContext | undefined;
}): Promise<BacklogResponse<U>>;
export declare function requestApiPostNoContent<T extends object>(options: {
    config: BacklogConfig;
    path: string;
    params: T | undefined;
    context: BacklogApiContext | undefined;
}): Promise<BacklogResponse<BacklogResponseNoContent>>;
export declare function requestApiPut<T extends object, U extends object>(options: {
    config: BacklogConfig;
    path: string;
    params: T | undefined;
    context: BacklogApiContext | undefined;
}): Promise<BacklogResponse<U>>;
export declare function requestApiPatch<T extends object, U extends object>(options: {
    config: BacklogConfig;
    path: string;
    params: T | undefined;
    context: BacklogApiContext | undefined;
}): Promise<BacklogResponse<U>>;
export declare function requestApiDelete<T extends object, U extends object>(options: {
    config: BacklogConfig;
    path: string;
    params: T | undefined;
    context: BacklogApiContext | undefined;
}): Promise<BacklogResponse<U>>;
export declare function createUploadParam(options: {
    params: PostAttachmentFileParams;
}): {
    contents: Blob;
    filename?: string;
};
