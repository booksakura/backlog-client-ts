export interface IssueTypeDetailed {
	readonly id: number;
	readonly projectId: number;
	readonly name: string;
	readonly color: string;
	readonly displayOrder: number;
	// TODO: unconfirmed
	readonly templateSummary: string;
	// TODO: unconfirmed
	readonly templateDescription: string;
}
