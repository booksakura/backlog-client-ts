import type { BacklogEntityMetadata } from "../utils/metadata/BacklogEntityMetadata";
import type { BacklogDataValidationResult } from "./BacklogDataValidationResult";
export interface BacklogDataValidator<T extends object> {
    validate(options?: {
        strict: boolean;
    }): Promise<BacklogDataValidationResult>;
    getEntityMetadata(): BacklogEntityMetadata<T>;
}
