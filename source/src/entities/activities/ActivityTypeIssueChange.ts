export interface ActivityTypeIssueChange {
	// TODO:
	readonly field:
		| "assigner"
		| "attachment"
		| "commit"
		| "component"
		| "description"
		| "limitDate"
		| "milestone"
		| "priority"
		| "resolution"
		| "status"
		| "version";
	readonly field_text: string;
	readonly new_value: string;
	readonly old_value: string;
	readonly type: string;
}
