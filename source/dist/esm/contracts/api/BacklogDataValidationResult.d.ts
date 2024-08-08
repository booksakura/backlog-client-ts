export interface BacklogDataValidationResultError {
    message?: string;
    extraKeys?: string[];
    missingKeys?: string[];
    differenceKeys?: {
        key: string;
        actual: unknown;
        expected: string;
    }[];
}
export interface BacklogDataValidationResult {
    isValid: boolean;
    errors: BacklogDataValidationResultError[];
}
