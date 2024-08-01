import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { BacklogResponseNoContent } from "../contracts/api/BacklogResponseNoContent";
import type { AddStarParams } from "./params/AddStarParams";
/**
 * Add Star スターの追加
 *
 * Adds star.
 */
export declare function addStar(config: BacklogConfig, params: AddStarParams, context?: BacklogApiContext): Promise<BacklogResponse<BacklogResponseNoContent>>;
