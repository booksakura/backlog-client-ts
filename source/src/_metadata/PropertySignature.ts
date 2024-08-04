import type { AddCategoryParams as endpoints_params_AddCategoryParams } from "../endpoints/params/AddCategoryParams";
import type { AddIssuecommentNotificationParams as endpoints_params_AddIssuecommentNotificationParams } from "../endpoints/params/AddIssuecommentNotificationParams";
import type { PropertyInfo } from "../utils/metadata/PropertyInfo";

export type PropertySignature = {
	(
		path: "endpoints/params/AddCategoryParams",
	): PropertyInfo<endpoints_params_AddCategoryParams>[];
	(
		path: "endpoints/params/AddIssuecommentNotificationParams",
	): PropertyInfo<endpoints_params_AddIssuecommentNotificationParams>[];
};
