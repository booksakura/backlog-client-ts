import { assert, resolveBacklogContainer } from "../utils/BacklogUtil";
export class BacklogDataValidatorConstant {
    options;
    constructor(options) {
        this.options = options;
        assert(options);
    }
    getEntityMetadata() {
        const meta = resolveBacklogContainer("BacklogMetadata");
        assert(meta);
        const metadata = meta.createEmptyEntityMetadata();
        return metadata;
    }
    async validate(options) {
        return {
            isValid: this.options.validate,
            errors: [],
        };
    }
}
//# sourceMappingURL=BacklogDataValidatorConstant.js.map