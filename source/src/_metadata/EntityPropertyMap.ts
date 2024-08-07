// automatically generated
import { registerEntityMetadata } from "./PropertyInfoMap";

export function loadMetaData() {
	registerEntityMetadata(() => {
		return new Map([
			[
				"entities/Project",
				{
					path: "entities/Project",
					type_name: "Project",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectKey", types: ["string"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "chartEnabled", types: ["boolean"], optional: false },
								{
									name: "useResolvedForChart",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "subtaskingEnabled",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "projectLeaderCanEditProjectLeader",
									types: ["boolean"],
									optional: false,
								},
								{ name: "useWiki", types: ["boolean"], optional: false },
								{ name: "useFileSharing", types: ["boolean"], optional: false },
								{
									name: "useWikiTreeView",
									types: ["boolean"],
									optional: false,
								},
								{ name: "useSubversion", types: ["boolean"], optional: false },
								{ name: "useGit", types: ["boolean"], optional: false },
								{
									name: "useOriginalImageSizeAtWiki",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "textFormattingRule",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "archived", types: ["boolean"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
								{
									name: "useDevAttributes",
									types: ["boolean"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/ActivityProject",
				{
					path: "entities/ActivityProject",
					type_name: "ActivityProject",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectKey", types: ["string"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "chartEnabled", types: ["boolean"], optional: false },
								{
									name: "useResolvedForChart",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "subtaskingEnabled",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "projectLeaderCanEditProjectLeader",
									types: ["boolean"],
									optional: false,
								},
								{ name: "useWiki", types: ["boolean"], optional: false },
								{ name: "useFileSharing", types: ["boolean"], optional: false },
								{
									name: "useWikiTreeView",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "useOriginalImageSizeAtWiki",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "textFormattingRule",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "archived", types: ["boolean"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
								{
									name: "useDevAttributes",
									types: ["boolean"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/NulabAccount",
				{
					path: "entities/NulabAccount",
					type_name: "NulabAccount",
					type_info_list: [
						{
							properties: [
								{ name: "nulabId", types: ["string"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "uniqueId", types: ["string"], optional: false },
								{ name: "iconUrl", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/User",
				{
					path: "entities/User",
					type_name: "User",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "userId", types: ["string"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "roleType", types: ["number"], optional: false },
								{ name: "lang", types: ["null", "string"], optional: false },
								{ name: "nulabAccount", types: ["object"], optional: false },
								{ name: "mailAddress", types: ["string"], optional: false },
								{ name: "keyword", types: ["string"], optional: false },
								{ name: "lastLoginTime", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/AttachmentFile",
				{
					path: "entities/AttachmentFile",
					type_name: "AttachmentFile",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "size", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityAttachmentFile",
				{
					path: "entities/activities/ActivityAttachmentFile",
					type_name: "ActivityAttachmentFile",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "size", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityExternalFileLinks",
				{
					path: "entities/activities/ActivityExternalFileLinks",
					type_name: "ActivityExternalFileLinks",
					type_info_list: [
						{
							properties: [
								{ name: "name", types: ["string"], optional: false },
								{ name: "url", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityGitRepository",
				{
					path: "entities/activities/ActivityGitRepository",
					type_name: "ActivityGitRepository",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "description", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityMilestone",
				{
					path: "entities/activities/ActivityMilestone",
					type_name: "ActivityMilestone",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{
									name: "start_date",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "reference_date",
									types: ["undefined", "string"],
									optional: true,
								},
								{ name: "description", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityNotification",
				{
					path: "entities/activities/ActivityNotification",
					type_name: "ActivityNotification",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "alreadyRead", types: ["boolean"], optional: false },
								{ name: "reason", types: ["number"], optional: false },
								{ name: "user", types: ["object"], optional: false },
								{
									name: "resourceAlreadyRead",
									types: ["boolean"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivitySharedFile",
				{
					path: "entities/activities/ActivitySharedFile",
					type_name: "ActivitySharedFile",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "dir", types: ["string"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "size", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeComment",
				{
					path: "entities/activities/ActivityTypeComment",
					type_name: "ActivityTypeComment",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "content", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeIssueChange",
				{
					path: "entities/activities/ActivityTypeIssueChange",
					type_name: "ActivityTypeIssueChange",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{ name: "field_text", types: ["string"], optional: false },
								{ name: "new_value", types: ["string"], optional: false },
								{ name: "old_value", types: ["string"], optional: false },
								{ name: "type", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeProjectGroupParty",
				{
					path: "entities/activities/ActivityTypeProjectGroupParty",
					type_name: "ActivityTypeProjectGroupParty",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeProjectGroupProjectActivities",
				{
					path: "entities/activities/ActivityTypeProjectGroupProjectActivities",
					type_name: "ActivityTypeProjectGroupProjectActivities",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "type", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeIssueCreated",
				{
					path: "entities/activities/ActivityTypeIssueCreated",
					type_name: "ActivityTypeIssueCreated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeIssueUpdated",
				{
					path: "entities/activities/ActivityTypeIssueUpdated",
					type_name: "ActivityTypeIssueUpdated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeIssueCommented",
				{
					path: "entities/activities/ActivityTypeIssueCommented",
					type_name: "ActivityTypeIssueCommented",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeIssueDeleted",
				{
					path: "entities/activities/ActivityTypeIssueDeleted",
					type_name: "ActivityTypeIssueDeleted",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeWikiCreated",
				{
					path: "entities/activities/ActivityTypeWikiCreated",
					type_name: "ActivityTypeWikiCreated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeWikiUpdated",
				{
					path: "entities/activities/ActivityTypeWikiUpdated",
					type_name: "ActivityTypeWikiUpdated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeWikiDeleted",
				{
					path: "entities/activities/ActivityTypeWikiDeleted",
					type_name: "ActivityTypeWikiDeleted",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeFileAdded",
				{
					path: "entities/activities/ActivityTypeFileAdded",
					type_name: "ActivityTypeFileAdded",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeFileUpdated",
				{
					path: "entities/activities/ActivityTypeFileUpdated",
					type_name: "ActivityTypeFileUpdated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeFileDeleted",
				{
					path: "entities/activities/ActivityTypeFileDeleted",
					type_name: "ActivityTypeFileDeleted",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeSVNCommitted",
				{
					path: "entities/activities/ActivityTypeSVNCommitted",
					type_name: "ActivityTypeSVNCommitted",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeGitPushed",
				{
					path: "entities/activities/ActivityTypeGitPushed",
					type_name: "ActivityTypeGitPushed",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeGitRepositoryCreated",
				{
					path: "entities/activities/ActivityTypeGitRepositoryCreated",
					type_name: "ActivityTypeGitRepositoryCreated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeIssueMultiUpdated",
				{
					path: "entities/activities/ActivityTypeIssueMultiUpdated",
					type_name: "ActivityTypeIssueMultiUpdated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeProjectUserAdded",
				{
					path: "entities/activities/ActivityTypeProjectUserAdded",
					type_name: "ActivityTypeProjectUserAdded",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeProjectUserDeleted",
				{
					path: "entities/activities/ActivityTypeProjectUserDeleted",
					type_name: "ActivityTypeProjectUserDeleted",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeCommentNotificationAdded",
				{
					path: "entities/activities/ActivityTypeCommentNotificationAdded",
					type_name: "ActivityTypeCommentNotificationAdded",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypePullRequestAdded",
				{
					path: "entities/activities/ActivityTypePullRequestAdded",
					type_name: "ActivityTypePullRequestAdded",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypePullRequestUpdated",
				{
					path: "entities/activities/ActivityTypePullRequestUpdated",
					type_name: "ActivityTypePullRequestUpdated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeCommentAddedonPullRequest",
				{
					path: "entities/activities/ActivityTypeCommentAddedonPullRequest",
					type_name: "ActivityTypeCommentAddedonPullRequest",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypePullRequestDeleted",
				{
					path: "entities/activities/ActivityTypePullRequestDeleted",
					type_name: "ActivityTypePullRequestDeleted",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["unknown"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeMilestoneCreated",
				{
					path: "entities/activities/ActivityTypeMilestoneCreated",
					type_name: "ActivityTypeMilestoneCreated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeMilestoneUpdated",
				{
					path: "entities/activities/ActivityTypeMilestoneUpdated",
					type_name: "ActivityTypeMilestoneUpdated",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeMilestoneDeleted",
				{
					path: "entities/activities/ActivityTypeMilestoneDeleted",
					type_name: "ActivityTypeMilestoneDeleted",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeProjectGroupAdded",
				{
					path: "entities/activities/ActivityTypeProjectGroupAdded",
					type_name: "ActivityTypeProjectGroupAdded",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/activities/ActivityTypeProjectGroupDeleted",
				{
					path: "entities/activities/ActivityTypeProjectGroupDeleted",
					type_name: "ActivityTypeProjectGroupDeleted",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/Activity",
				{
					path: "entities/Activity",
					type_name: "Activity",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["unknown"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["object"], optional: false },
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/ApiRateLimit",
				{
					path: "entities/ApiRateLimit",
					type_name: "ApiRateLimit",
					type_info_list: [
						{
							properties: [
								{ name: "limit", types: ["number"], optional: false },
								{ name: "remaining", types: ["number"], optional: false },
								{ name: "reset", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Category",
				{
					path: "entities/Category",
					type_name: "Category",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/ExternalFileLink",
				{
					path: "entities/ExternalFileLink",
					type_name: "ExternalFileLink",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "serviceType",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "name", types: ["string"], optional: false },
								{ name: "url", types: ["string"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{ name: "updatedUser", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/IssueAttachmentFile",
				{
					path: "entities/IssueAttachmentFile",
					type_name: "IssueAttachmentFile",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "size", types: ["number"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/IssueStatus",
				{
					path: "entities/IssueStatus",
					type_name: "IssueStatus",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "color", types: ["string"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/IssueType",
				{
					path: "entities/IssueType",
					type_name: "IssueType",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "color", types: ["string"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Version",
				{
					path: "entities/Version",
					type_name: "Version",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{
									name: "description",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "startDate",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "releaseDueDate",
									types: ["undefined", "string"],
									optional: true,
								},
								{ name: "archived", types: ["boolean"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Milestone",
				{
					path: "entities/Milestone",
					type_name: "Milestone",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{
									name: "description",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "startDate",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "releaseDueDate",
									types: ["undefined", "string"],
									optional: true,
								},
								{ name: "archived", types: ["boolean"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Priority",
				{
					path: "entities/Priority",
					type_name: "Priority",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Resolution",
				{
					path: "entities/Resolution",
					type_name: "Resolution",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/SharedFile",
				{
					path: "entities/SharedFile",
					type_name: "SharedFile",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "type", types: ["string"], optional: false },
								{ name: "dir", types: ["string"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "size", types: ["number"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{
									name: "updatedUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "updated",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/Star",
				{
					path: "entities/Star",
					type_name: "Star",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "comment",
									types: ["undefined", "string"],
									optional: true,
								},
								{ name: "url", types: ["string"], optional: false },
								{ name: "title", types: ["string"], optional: false },
								{ name: "presenter", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Issue",
				{
					path: "entities/Issue",
					type_name: "Issue",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "issueKey", types: ["string"], optional: false },
								{ name: "keyId", types: ["number"], optional: false },
								{ name: "issueType", types: ["object"], optional: false },
								{ name: "summary", types: ["string"], optional: false },
								{ name: "description", types: ["string"], optional: false },
								{
									name: "resolution",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "priority", types: ["object"], optional: false },
								{ name: "status", types: ["object"], optional: false },
								{
									name: "assignee",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "category", types: ["array"], optional: false },
								{ name: "versions", types: ["array"], optional: false },
								{ name: "milestone", types: ["array"], optional: false },
								{
									name: "startDate",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "dueDate", types: ["null", "string"], optional: false },
								{
									name: "estimatedHours",
									types: ["null", "number"],
									optional: false,
								},
								{
									name: "actualHours",
									types: ["null", "number"],
									optional: false,
								},
								{
									name: "parentIssueId",
									types: ["null", "number"],
									optional: false,
								},
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{ name: "updatedUser", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
								{ name: "customFields", types: ["array"], optional: false },
								{ name: "attachments", types: ["array"], optional: false },
								{ name: "sharedFiles", types: ["array"], optional: false },
								{
									name: "externalFileLinks",
									types: ["array"],
									optional: false,
								},
								{ name: "stars", types: ["array"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/changelogs/IssueCommentChangeLogString",
				{
					path: "entities/changelogs/IssueCommentChangeLogString",
					type_name: "IssueCommentChangeLogString",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{
									name: "newValue",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "originalValue",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "attachmentInfo", types: ["null"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{ name: "notificationInfo", types: ["null"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/changelogs/IssueCommentChangeLogDate",
				{
					path: "entities/changelogs/IssueCommentChangeLogDate",
					type_name: "IssueCommentChangeLogDate",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{
									name: "newValue",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "originalValue",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "attachmentInfo", types: ["null"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{ name: "notificationInfo", types: ["null"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/changelogs/IssueCommentChangeLogAttachment",
				{
					path: "entities/changelogs/IssueCommentChangeLogAttachment",
					type_name: "IssueCommentChangeLogAttachment",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{
									name: "newValue",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "originalValue",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "attachmentInfo", types: ["object"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{ name: "notificationInfo", types: ["null"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/changelogs/IssueCommentChangeLogNotification",
				{
					path: "entities/changelogs/IssueCommentChangeLogNotification",
					type_name: "IssueCommentChangeLogNotification",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{ name: "newValue", types: ["null"], optional: false },
								{ name: "originalValue", types: ["null"], optional: false },
								{ name: "attachmentInfo", types: ["null"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{
									name: "notificationInfo",
									types: ["object"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/changelogs/IssueCommentChangeLogCommit",
				{
					path: "entities/changelogs/IssueCommentChangeLogCommit",
					type_name: "IssueCommentChangeLogCommit",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{ name: "newValue", types: ["string"], optional: false },
								{ name: "originalValue", types: ["null"], optional: false },
								{ name: "attachmentInfo", types: ["null"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{ name: "notificationInfo", types: ["null"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/IssueCommentChangeLog",
				{
					path: "entities/IssueCommentChangeLog",
					type_name: "IssueCommentChangeLog",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{
									name: "newValue",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "originalValue",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "attachmentInfo", types: ["null"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{ name: "notificationInfo", types: ["null"], optional: false },
							],
						},
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{
									name: "newValue",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "originalValue",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "attachmentInfo", types: ["null"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{ name: "notificationInfo", types: ["null"], optional: false },
							],
						},
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{
									name: "newValue",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "originalValue",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "attachmentInfo", types: ["object"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{ name: "notificationInfo", types: ["null"], optional: false },
							],
						},
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{ name: "newValue", types: ["null"], optional: false },
								{ name: "originalValue", types: ["null"], optional: false },
								{ name: "attachmentInfo", types: ["null"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{
									name: "notificationInfo",
									types: ["object"],
									optional: false,
								},
							],
						},
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{ name: "newValue", types: ["string"], optional: false },
								{ name: "originalValue", types: ["null"], optional: false },
								{ name: "attachmentInfo", types: ["null"], optional: false },
								{ name: "attributeInfo", types: ["null"], optional: false },
								{ name: "notificationInfo", types: ["null"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/IssueCommentNotification",
				{
					path: "entities/IssueCommentNotification",
					type_name: "IssueCommentNotification",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "alreadyRead", types: ["boolean"], optional: false },
								{ name: "reason", types: ["number"], optional: false },
								{ name: "user", types: ["object"], optional: false },
								{
									name: "resourceAlreadyRead",
									types: ["boolean"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/IssueComment",
				{
					path: "entities/IssueComment",
					type_name: "IssueComment",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "issueId", types: ["number"], optional: false },
								{ name: "content", types: ["null", "string"], optional: false },
								{ name: "changeLog", types: ["array"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
								{ name: "stars", types: ["array"], optional: false },
								{ name: "notifications", types: ["array"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/IssueCommentCount",
				{
					path: "entities/IssueCommentCount",
					type_name: "IssueCommentCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/IssueCount",
				{
					path: "entities/IssueCount",
					type_name: "IssueCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/IssueTypeDetailed",
				{
					path: "entities/IssueTypeDetailed",
					type_name: "IssueTypeDetailed",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "color", types: ["string"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
								{ name: "templateSummary", types: ["string"], optional: false },
								{
									name: "templateDescription",
									types: ["string"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/Licence",
				{
					path: "entities/Licence",
					type_name: "Licence",
					type_info_list: [
						{
							properties: [
								{ name: "licenceTypeId", types: ["number"], optional: false },
								{ name: "projectLimit", types: ["number"], optional: false },
								{ name: "userLimit", types: ["number"], optional: false },
								{ name: "componentLimit", types: ["number"], optional: false },
								{ name: "versionLimit", types: ["number"], optional: false },
								{ name: "issueLimit", types: ["number"], optional: false },
								{ name: "commentLimit", types: ["number"], optional: false },
								{ name: "attachmentLimit", types: ["number"], optional: false },
								{
									name: "attachmentLimitPerFile",
									types: ["number"],
									optional: false,
								},
								{
									name: "attachmentNumLimit",
									types: ["number"],
									optional: false,
								},
								{ name: "remoteAddress", types: ["boolean"], optional: false },
								{
									name: "remoteAddressLimit",
									types: ["number"],
									optional: false,
								},
								{ name: "wikiAttachment", types: ["boolean"], optional: false },
								{
									name: "wikiAttachmentLimitPerFile",
									types: ["number"],
									optional: false,
								},
								{
									name: "wikiAttachmentNumLimit",
									types: ["number"],
									optional: false,
								},
								{ name: "fileSharing", types: ["boolean"], optional: false },
								{ name: "subversion", types: ["boolean"], optional: false },
								{
									name: "subversionExternal",
									types: ["boolean"],
									optional: false,
								},
								{ name: "git", types: ["boolean"], optional: false },
								{
									name: "pullRequestAttachmentLimitPerFile",
									types: ["number"],
									optional: false,
								},
								{
									name: "pullRequestAttachmentNumLimit",
									types: ["number"],
									optional: false,
								},
								{ name: "storageLimit", types: ["number"], optional: false },
								{ name: "gantt", types: ["boolean"], optional: false },
								{ name: "burndown", types: ["boolean"], optional: false },
								{
									name: "parentChildIssue",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "postIssueByMail",
									types: ["boolean"],
									optional: false,
								},
								{ name: "nulabAccount", types: ["boolean"], optional: false },
								{ name: "attribute", types: ["boolean"], optional: false },
								{ name: "attributeLimit", types: ["number"], optional: false },
								{ name: "startedOn", types: ["string"], optional: false },
								{ name: "limitDate", types: ["string"], optional: false },
								{ name: "active", types: ["boolean"], optional: false },
								{
									name: "paymentId",
									types: ["undefined", "null"],
									optional: true,
								},
								{
									name: "paymentMonth",
									types: ["undefined", "null"],
									optional: true,
								},
								{
									name: "subscribedOn",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "trialExpiryDate",
									types: ["undefined", "null"],
									optional: true,
								},
								{
									name: "initialCosts",
									types: ["undefined", "number"],
									optional: true,
								},
								{
									name: "price",
									types: ["undefined", "number"],
									optional: true,
								},
								{
									name: "licenceKey",
									types: ["undefined", "null"],
									optional: true,
								},
								{
									name: "nulabAppsIntegration",
									types: ["boolean"],
									optional: false,
								},
								{ name: "issueTemplate", types: ["boolean"], optional: false },
								{
									name: "createdUserId",
									types: ["undefined", "number"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "updatedUserId",
									types: ["undefined", "number"],
									optional: true,
								},
								{
									name: "updated",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/NotificationCount",
				{
					path: "entities/NotificationCount",
					type_name: "NotificationCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/NotificationUnreadCount",
				{
					path: "entities/NotificationUnreadCount",
					type_name: "NotificationUnreadCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/ProjectActivity",
				{
					path: "entities/ProjectActivity",
					type_name: "ProjectActivity",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["unknown"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/SpaceDiskUsageDetail",
				{
					path: "entities/SpaceDiskUsageDetail",
					type_name: "SpaceDiskUsageDetail",
					type_info_list: [
						{
							properties: [
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "issue", types: ["number"], optional: false },
								{ name: "wiki", types: ["number"], optional: false },
								{ name: "file", types: ["number"], optional: false },
								{ name: "subversion", types: ["number"], optional: false },
								{ name: "git", types: ["number"], optional: false },
								{ name: "gitLFS", types: ["number"], optional: false },
								{ name: "pullRequest", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/ProjectDiskUsage",
				{
					path: "entities/ProjectDiskUsage",
					type_name: "ProjectDiskUsage",
					type_info_list: [
						{
							properties: [
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "issue", types: ["number"], optional: false },
								{ name: "wiki", types: ["number"], optional: false },
								{ name: "file", types: ["number"], optional: false },
								{ name: "subversion", types: ["number"], optional: false },
								{ name: "git", types: ["number"], optional: false },
								{ name: "gitLFS", types: ["number"], optional: false },
								{ name: "pullRequest", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/ProjectStatus",
				{
					path: "entities/ProjectStatus",
					type_name: "ProjectStatus",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "color", types: ["string"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestAttachmentFile",
				{
					path: "entities/PullRequestAttachmentFile",
					type_name: "PullRequestAttachmentFile",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "size", types: ["number"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestStatusBase",
				{
					path: "entities/PullRequestStatusBase",
					type_name: "PullRequestStatusBase",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestStatusOpen",
				{
					path: "entities/PullRequestStatusOpen",
					type_name: "PullRequestStatusOpen",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestStatusClosed",
				{
					path: "entities/PullRequestStatusClosed",
					type_name: "PullRequestStatusClosed",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestStatusMerged",
				{
					path: "entities/PullRequestStatusMerged",
					type_name: "PullRequestStatusMerged",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestStatus",
				{
					path: "entities/PullRequestStatus",
					type_name: "PullRequestStatus",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequest",
				{
					path: "entities/PullRequest",
					type_name: "PullRequest",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "repositoryId", types: ["number"], optional: false },
								{ name: "number", types: ["number"], optional: false },
								{ name: "summary", types: ["string"], optional: false },
								{ name: "description", types: ["string"], optional: false },
								{ name: "base", types: ["string"], optional: false },
								{ name: "branch", types: ["string"], optional: false },
								{ name: "status", types: ["object"], optional: false },
								{
									name: "assignee",
									types: ["null", "object"],
									optional: false,
								},
								{ name: "issue", types: ["null", "object"], optional: false },
								{
									name: "baseCommit",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "branchCommit",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "mergeCommit",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "closeAt", types: ["null", "string"], optional: false },
								{ name: "mergeAt", types: ["null", "string"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{ name: "updatedUser", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
								{ name: "attachments", types: ["array"], optional: false },
								{ name: "stars", types: ["array"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/changelogs/PullRequestCommentChangeLogUpdate",
				{
					path: "entities/changelogs/PullRequestCommentChangeLogUpdate",
					type_name: "PullRequestCommentChangeLogUpdate",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{
									name: "newValue",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "originalValue",
									types: ["null", "string"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/changelogs/PullRequestCommentChangeLogNotificationPullRequestCreate",
				{
					path: "entities/changelogs/PullRequestCommentChangeLogNotificationPullRequestCreate",
					type_name: "PullRequestCommentChangeLogNotificationPullRequestCreate",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{ name: "newValue", types: ["string"], optional: false },
								{ name: "originalValue", types: ["null"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestCommentChangeLog",
				{
					path: "entities/PullRequestCommentChangeLog",
					type_name: "PullRequestCommentChangeLog",
					type_info_list: [
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{
									name: "newValue",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "originalValue",
									types: ["null", "string"],
									optional: false,
								},
							],
						},
						{
							properties: [
								{ name: "field", types: ["string"], optional: false },
								{ name: "newValue", types: ["string"], optional: false },
								{ name: "originalValue", types: ["null"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestCommentNotification",
				{
					path: "entities/PullRequestCommentNotification",
					type_name: "PullRequestCommentNotification",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "alreadyRead", types: ["boolean"], optional: false },
								{ name: "reason", types: ["number"], optional: false },
								{ name: "user", types: ["object"], optional: false },
								{
									name: "resourceAlreadyRead",
									types: ["boolean"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/PullRequestComment",
				{
					path: "entities/PullRequestComment",
					type_name: "PullRequestComment",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "oldBlobId",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "newBlobId",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "filePath",
									types: ["null", "string"],
									optional: false,
								},
								{
									name: "position",
									types: ["null", "number"],
									optional: false,
								},
								{ name: "content", types: ["string"], optional: false },
								{ name: "changeLog", types: ["array"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
								{ name: "stars", types: ["array"], optional: false },
								{ name: "notifications", types: ["array"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestCommentCount",
				{
					path: "entities/PullRequestCommentCount",
					type_name: "PullRequestCommentCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/PullRequestCount",
				{
					path: "entities/PullRequestCount",
					type_name: "PullRequestCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/RateLimit",
				{
					path: "entities/RateLimit",
					type_name: "RateLimit",
					type_info_list: [
						{
							properties: [
								{ name: "rateLimit", types: ["object"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/RecentlyViewedIssue",
				{
					path: "entities/RecentlyViewedIssue",
					type_name: "RecentlyViewedIssue",
					type_info_list: [
						{
							properties: [
								{ name: "issue", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/RecentlyViewedProject",
				{
					path: "entities/RecentlyViewedProject",
					type_name: "RecentlyViewedProject",
					type_info_list: [
						{
							properties: [
								{ name: "project", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/WikiTag",
				{
					path: "entities/WikiTag",
					type_name: "WikiTag",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Wiki",
				{
					path: "entities/Wiki",
					type_name: "Wiki",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "content", types: ["string"], optional: false },
								{ name: "tags", types: ["array"], optional: false },
								{ name: "attachments", types: ["array"], optional: false },
								{ name: "sharedFiles", types: ["array"], optional: false },
								{ name: "stars", types: ["array"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{ name: "updatedUser", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/RecentlyViewedWiki",
				{
					path: "entities/RecentlyViewedWiki",
					type_name: "RecentlyViewedWiki",
					type_info_list: [
						{
							properties: [
								{ name: "page", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Repository",
				{
					path: "entities/Repository",
					type_name: "Repository",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectId", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "description", types: ["string"], optional: false },
								{ name: "hookUrl", types: ["null", "string"], optional: false },
								{ name: "httpUrl", types: ["string"], optional: false },
								{ name: "sshUrl", types: ["string"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
								{
									name: "pushedAt",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{ name: "updatedUser", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Space",
				{
					path: "entities/Space",
					type_name: "Space",
					type_info_list: [
						{
							properties: [
								{ name: "spaceKey", types: ["string"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "ownerId", types: ["number"], optional: false },
								{ name: "lang", types: ["null", "string"], optional: false },
								{ name: "timezone", types: ["string"], optional: false },
								{ name: "reportSendTime", types: ["string"], optional: false },
								{
									name: "textFormattingRule",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "created", types: ["string"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/SpaceActivity",
				{
					path: "entities/SpaceActivity",
					type_name: "SpaceActivity",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["unknown"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/SpaceDiskUsage",
				{
					path: "entities/SpaceDiskUsage",
					type_name: "SpaceDiskUsage",
					type_info_list: [
						{
							properties: [
								{ name: "capacity", types: ["number"], optional: false },
								{ name: "issue", types: ["number"], optional: false },
								{ name: "wiki", types: ["number"], optional: false },
								{ name: "file", types: ["number"], optional: false },
								{ name: "subversion", types: ["number"], optional: false },
								{ name: "git", types: ["number"], optional: false },
								{ name: "gitLFS", types: ["number"], optional: false },
								{ name: "pullRequest", types: ["number"], optional: false },
								{ name: "details", types: ["array"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/SpaceNotification",
				{
					path: "entities/SpaceNotification",
					type_name: "SpaceNotification",
					type_info_list: [
						{
							properties: [
								{ name: "content", types: ["string"], optional: false },
								{
									name: "updated",
									types: ["undefined", "string"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/StarCount",
				{
					path: "entities/StarCount",
					type_name: "StarCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Team",
				{
					path: "entities/Team",
					type_name: "Team",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "members", types: ["array"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "created", types: ["string"], optional: false },
								{
									name: "updatedUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/UserActivity",
				{
					path: "entities/UserActivity",
					type_name: "UserActivity",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "type", types: ["number"], optional: false },
								{ name: "content", types: ["unknown"], optional: false },
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "createdUser",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "created",
									types: ["undefined", "string"],
									optional: true,
								},
								{
									name: "notifications",
									types: ["undefined", "array"],
									optional: true,
								},
							],
						},
					],
				},
			],
			[
				"entities/UserNotificationProject",
				{
					path: "entities/UserNotificationProject",
					type_name: "UserNotificationProject",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "projectKey", types: ["string"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "chartEnabled", types: ["boolean"], optional: false },
								{
									name: "useResolvedForChart",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "subtaskingEnabled",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "projectLeaderCanEditProjectLeader",
									types: ["boolean"],
									optional: false,
								},
								{ name: "useWiki", types: ["boolean"], optional: false },
								{ name: "useFileSharing", types: ["boolean"], optional: false },
								{
									name: "useWikiTreeView",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "useOriginalImageSizeAtWiki",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "textFormattingRule",
									types: ["null", "string"],
									optional: false,
								},
								{ name: "archived", types: ["boolean"], optional: false },
								{ name: "displayOrder", types: ["number"], optional: false },
								{
									name: "useDevAttributes",
									types: ["boolean"],
									optional: false,
								},
							],
						},
					],
				},
			],
			[
				"entities/UserNotification",
				{
					path: "entities/UserNotification",
					type_name: "UserNotification",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "alreadyRead", types: ["boolean"], optional: false },
								{ name: "reason", types: ["number"], optional: false },
								{ name: "user", types: ["object"], optional: false },
								{
									name: "resourceAlreadyRead",
									types: ["boolean"],
									optional: false,
								},
								{
									name: "project",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "issue",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "comment",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "pullRequest",
									types: ["undefined", "object"],
									optional: true,
								},
								{
									name: "pullRequestComment",
									types: ["undefined", "object"],
									optional: true,
								},
								{ name: "sender", types: ["object"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/watchingitems/WatchingItemIssue",
				{
					path: "entities/watchingitems/WatchingItemIssue",
					type_name: "WatchingItemIssue",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "resourceAlreadyRead",
									types: ["boolean"],
									optional: false,
								},
								{ name: "note", types: ["null", "string"], optional: false },
								{ name: "type", types: ["string"], optional: false },
								{ name: "issue", types: ["object"], optional: false },
								{
									name: "lastContentUpdated",
									types: ["string"],
									optional: false,
								},
								{ name: "created", types: ["string"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/WatchingItem",
				{
					path: "entities/WatchingItem",
					type_name: "WatchingItem",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{
									name: "resourceAlreadyRead",
									types: ["boolean"],
									optional: false,
								},
								{ name: "note", types: ["null", "string"], optional: false },
								{ name: "type", types: ["string"], optional: false },
								{ name: "issue", types: ["object"], optional: false },
								{
									name: "lastContentUpdated",
									types: ["string"],
									optional: false,
								},
								{ name: "created", types: ["string"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/WatchingItemCount",
				{
					path: "entities/WatchingItemCount",
					type_name: "WatchingItemCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/Webhook",
				{
					path: "entities/Webhook",
					type_name: "Webhook",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "description", types: ["string"], optional: false },
								{ name: "hookUrl", types: ["string"], optional: false },
								{ name: "allEvent", types: ["boolean"], optional: false },
								{ name: "activityTypeIds", types: ["array"], optional: false },
								{ name: "created", types: ["string"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "updated", types: ["string"], optional: false },
								{ name: "updatedUser", types: ["object"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/WikiAttachmentFile",
				{
					path: "entities/WikiAttachmentFile",
					type_name: "WikiAttachmentFile",
					type_info_list: [
						{
							properties: [
								{ name: "id", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "size", types: ["number"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/WikiCount",
				{
					path: "entities/WikiCount",
					type_name: "WikiCount",
					type_info_list: [
						{
							properties: [
								{ name: "count", types: ["number"], optional: false },
							],
						},
					],
				},
			],
			[
				"entities/WikiHistory",
				{
					path: "entities/WikiHistory",
					type_name: "WikiHistory",
					type_info_list: [
						{
							properties: [
								{ name: "pageId", types: ["number"], optional: false },
								{ name: "version", types: ["number"], optional: false },
								{ name: "name", types: ["string"], optional: false },
								{ name: "content", types: ["string"], optional: false },
								{ name: "createdUser", types: ["object"], optional: false },
								{ name: "created", types: ["string"], optional: false },
							],
						},
					],
				},
			],
		]);
	});
}
