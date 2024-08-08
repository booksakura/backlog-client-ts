"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogDataValidatorConstant = void 0;
const BacklogUtil_1 = require("../utils/BacklogUtil");
class BacklogDataValidatorConstant {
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
    validate(options) {
        return __awaiter(this, void 0, void 0, function* () {
            return {
                isValid: this.options.validate,
                errors: [],
            };
        });
    }
}
exports.BacklogDataValidatorConstant = BacklogDataValidatorConstant;
//# sourceMappingURL=BacklogDataValidatorConstant.js.map