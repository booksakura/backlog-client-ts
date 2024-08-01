import type { ApiRateLimit } from "./ApiRateLimit";
export interface RateLimit {
    readonly rateLimit: {
        rateLimit: {
            read: ApiRateLimit;
            update: ApiRateLimit;
            search: ApiRateLimit;
            icon: ApiRateLimit;
        };
    };
}
