export interface Version {
	readonly id: number;
	readonly projectId: number;
	readonly name: string;
	readonly description?: string;
	readonly startDate?: string;
	readonly releaseDueDate?: string;
	readonly archived: boolean;
	readonly displayOrder: number;
}
