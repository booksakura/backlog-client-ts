import type { UnixTimeNumber } from "../types/UnixTimeNumber";
export interface ApiRateLimit {
    limit: number;
    remaining: number;
    reset: UnixTimeNumber;
}
