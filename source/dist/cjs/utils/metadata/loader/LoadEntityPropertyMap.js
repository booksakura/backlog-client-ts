"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEntityPropertyMap = loadEntityPropertyMap;
const EntityPropertyMap_1 = require("../../../_metadata/EntityPropertyMap");
let init = false;
function loadEntityPropertyMap() {
    if (init) {
        return;
    }
    init = true;
    (0, EntityPropertyMap_1.loadMetaData)();
}
//# sourceMappingURL=LoadEntityPropertyMap.js.map