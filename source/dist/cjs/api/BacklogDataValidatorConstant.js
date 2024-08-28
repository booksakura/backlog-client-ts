"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogDataValidatorConstant = void 0;
const BacklogUtil_1 = require("../utils/BacklogUtil");
class BacklogDataValidatorConstant {
    options;
    constructor(options) {
        this.options = options;
        (0, BacklogUtil_1.assert)(options);
    }
    getEntityMetadata() {
        const meta = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogMetadata");
        (0, BacklogUtil_1.assert)(meta);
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
exports.BacklogDataValidatorConstant = BacklogDataValidatorConstant;
//# sourceMappingURL=BacklogDataValidatorConstant.js.map