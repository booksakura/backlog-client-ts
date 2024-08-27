import { BacklogError } from "../errors/BacklogError";
import { assert, resolveBacklogContainer } from "../utils/BacklogUtil";
export class BacklogResponse {
    options;
    constructor(options) {
        this.options = options;
        assert(options);
        assert(options.request);
        assert(options.response);
        assert(options.spec);
    }
    data() {
        return this.options.data;
    }
    getResponse() {
        return this.options.response;
    }
    validator() {
        const spec = this.getSpec();
        return resolveBacklogContainer("BacklogDataValidator", {
            response: this,
            validate: {
                entity_type_key: spec.getEntityTypeKey(),
            },
        });
    }
    getSpec() {
        const meta = resolveBacklogContainer("BacklogMetadata");
        assert(meta);
        if (this.options.spec.endpoint && this.options.spec.method) {
            const spec = meta.getApiSpec(this.options.spec.endpoint, this.options.spec.method);
            if (spec) {
                return spec;
            }
        }
        throw new BacklogError("Api Spec Metadata Not Found");
    }
}
//# sourceMappingURL=BacklogResponse.js.map