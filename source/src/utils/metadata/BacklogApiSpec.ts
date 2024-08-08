import type { RequestMethod } from "../../types/RequestMethod";

export class BacklogApiSpec {
	constructor(
		private readonly options: {
			readonly doc_url: string;
			readonly name: string;
			readonly title: string;
			readonly role: (
				| "All"
				| "Administrator"
				| "Project Administrator"
				| "Normal User"
				| "Reporter"
				| "Guest Reporter"
			)[];
			readonly method: RequestMethod;
			readonly endpoint: string;
			readonly deprecated: boolean;
		},
	) {}
}
