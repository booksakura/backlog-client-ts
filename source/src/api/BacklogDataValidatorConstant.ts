import type { BacklogDataValidationResult } from "../contracts/api/BacklogDataValidationResult";
import type { BacklogDataValidator as BacklogDataValidatorContract } from "../contracts/api/BacklogDataValidator";
import type { BacklogEntityMetadata } from "../utils/metadata/BacklogEntityMetadata";
import { BacklogMetadata } from "../utils/metadata/BacklogMetadata";

export class BacklogDataValidatorConstant<T extends object>
	implements BacklogDataValidatorContract<T>
{
	constructor(
		private options: {
			validate: boolean;
		},
	) {}

	getEntityMetadata(): BacklogEntityMetadata<T> {
		const meta = new BacklogMetadata<T>();
		const metadata = meta.createEmptyEntityMetadata();
		return metadata;
	}

	async validate(options?: {
		strict: boolean;
	}): Promise<BacklogDataValidationResult> {
		return {
			isValid: this.options.validate,
			errors: [],
		};
	}
}
