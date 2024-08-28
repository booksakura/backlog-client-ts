"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogResponse = void 0;
const BacklogError_1 = require("../errors/BacklogError");
const BacklogUtil_1 = require("../utils/BacklogUtil");
class BacklogResponse {
    options;
    constructor(options) {
        this.options = options;
        (0, BacklogUtil_1.assert)(options);
        (0, BacklogUtil_1.assert)(options.request);
        (0, BacklogUtil_1.assert)(options.response);
        (0, BacklogUtil_1.assert)(options.spec);
    }
    data() {
        return this.options.data;
    }
    getResponse() {
        return this.options.response;
    }
    validator() {
        const spec = this.getSpec();
        return (0, BacklogUtil_1.resolveBacklogContainer)("BacklogDataValidator", {
            response: this,
            validate: {
                entity_type_key: spec.getEntityTypeKey(),
            },
        });
    }
    getSpec() {
        const meta = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogMetadata");
        (0, BacklogUtil_1.assert)(meta);
        if (this.options.spec.endpoint && this.options.spec.method) {
            const spec = meta.getApiSpec(this.options.spec.endpoint, this.options.spec.method);
            if (spec) {
                return spec;
            }
        }
        throw new BacklogError_1.BacklogError("Api Spec Metadata Not Found");
    }
}
exports.BacklogResponse = BacklogResponse;
//# sourceMappingURL=BacklogResponse.js.map