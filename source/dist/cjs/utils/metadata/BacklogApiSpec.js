"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiSpec = void 0;
const BacklogMetaUtil_1 = require("./BacklogMetaUtil");
class BacklogApiSpec {
    info;
    entity_key;
    constructor(info) {
        this.info = info;
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        const path = this.info.entity_path;
        this.entity_key = (0, BacklogMetaUtil_1.getMetaTypeKey)(path);
    }
    getEntityTypeKey() {
        return this.entity_key;
    }
}
exports.BacklogApiSpec = BacklogApiSpec;
//# sourceMappingURL=BacklogApiSpec.js.map