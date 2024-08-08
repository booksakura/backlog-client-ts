import type { BacklogDataValidationResult } from "../contracts/api/BacklogDataValidationResult";
import type { BacklogDataValidator as BacklogDataValidatorContract } from "../contracts/api/BacklogDataValidator";
import type { BacklogEntityMetadata } from "../contracts/utils/metadata/BacklogEntityMetadata";
import { assert, resolveBacklogContainer } from "../utils/BacklogUtil";

export class BacklogDataValidatorConstant<T extends object>
	implements BacklogDataValidatorContract<T>
{
	constructor(
		private options: {
			validate: boolean;
		},
	) {
		assert(options);
	}

	getEntityMetadata(): BacklogEntityMetadata<T> {
		const meta = resolveBacklogContainer<T>("BacklogMetadata");
		assert(meta);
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
