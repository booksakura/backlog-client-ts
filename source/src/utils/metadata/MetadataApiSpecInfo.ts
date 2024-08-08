import type { RequestMethod } from "../../types/RequestMethod";

export class MetadataApiSpecInfo {
	constructor(
		public readonly doc_url: string,
		public readonly name: string,
		public readonly title: string,
		public readonly role: (
			| "All"
			| "Administrator"
			| "Project Administrator"
			| "Normal User"
			| "Reporter"
			| "Guest Reporter"
		)[],
		public readonly method: RequestMethod,
		public readonly endpoint: string,
		public readonly deprecated: boolean,
		public readonly entity_path: string,
	) {}
}
