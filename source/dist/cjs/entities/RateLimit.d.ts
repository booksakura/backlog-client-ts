import type { ApiRateLimit } from "./ApiRateLimit";
export interface RateLimit {
    readonly rateLimit: {
        readonly rateLimit: {
            readonly read: ApiRateLimit;
            readonly update: ApiRateLimit;
            readonly search: ApiRateLimit;
            readonly icon: ApiRateLimit;
        };
    };
}
