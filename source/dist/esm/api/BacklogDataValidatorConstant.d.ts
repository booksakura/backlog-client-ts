import type { BacklogDataValidationResult } from "../contracts/api/BacklogDataValidationResult";
import type { BacklogDataValidator as BacklogDataValidatorContract } from "../contracts/api/BacklogDataValidator";
import type { BacklogEntityMetadata } from "../contracts/utils/metadata/BacklogEntityMetadata";
export declare class BacklogDataValidatorConstant<T extends object> implements BacklogDataValidatorContract<T> {
    private options;
    constructor(options: {
        validate: boolean;
    });
    getEntityMetadata(): BacklogEntityMetadata<T>;
    validate(options?: {
        strict: boolean;
    }): Promise<BacklogDataValidationResult>;
}
