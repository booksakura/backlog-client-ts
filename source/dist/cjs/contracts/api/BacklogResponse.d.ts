import type { BacklogApiSpec } from "../utils/metadata/BacklogApiSpec";
import type { BacklogDataValidator } from "./BacklogDataValidator";
import type { BacklogHttpResponse } from "./BacklogHttpResponse";
export interface BacklogResponse<T extends object> {
    data(): T;
    getResponse(): BacklogHttpResponse;
    validator(): BacklogDataValidator<T>;
    getSpec(): BacklogApiSpec<T>;
}
