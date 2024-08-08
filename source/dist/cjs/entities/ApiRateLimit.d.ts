import type { UnixTimeNumber } from "../types/UnixTimeNumber";
export interface ApiRateLimit {
    readonly limit: number;
    readonly remaining: number;
    readonly reset: UnixTimeNumber;
}
