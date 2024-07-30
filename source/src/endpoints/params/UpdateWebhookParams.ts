import type { ActivityTypeId } from "../../types/ActivityTypeId";
import type { URlString } from "../../types/URlString";

export type UpdateWebhookParams =
	| UpdateWebhookActivityEventParams
	| UpdateWebhookAllEventParams;

interface UpdateWebhookActivityEventParams {
	/** Project ID or Project Key プロジェクトのID または プロジェクトキー */
	projectIdOrKey?: string | number;
	/** Webhook ID WebhookのID */
	webhookId?: string;
	/** Name 名前 */
	name?: string;
	/** Description 詳細 */
	description?: string;
	/** hook URL */
	hookUrl?: URlString;
	/** True to make all events notified 全てのイベントを通知 */
	allEvent?: false;
	/** Event ID to be notified 通知するイベントのID */
	activityTypeIds?: ActivityTypeId[];
}

type UpdateWebhookAllEventParams = Omit<
	UpdateWebhookActivityEventParams,
	"allEvent" | "activityTypeIds"
> & {
	/** True to make all events notified 全てのイベントを通知 */
	allEvent?: true;
	/** Event ID to be notified 通知するイベントのID */
	activityTypeIds?: Array<never>;
};
