import { getMetaTypeKey } from "./BacklogMetaUtil";
export class BacklogApiSpec {
    info;
    entity_key;
    constructor(info) {
        this.info = info;
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        const path = this.info.entity_path;
        this.entity_key = getMetaTypeKey(path);
    }
    getEntityTypeKey() {
        return this.entity_key;
    }
}
//# sourceMappingURL=BacklogApiSpec.js.map