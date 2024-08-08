"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadMetadata = loadMetadata;
const LoadApiSpecList_1 = require("./LoadApiSpecList");
const LoadEntityPropertyMap_1 = require("./LoadEntityPropertyMap");
function loadMetadata() {
    (0, LoadEntityPropertyMap_1.loadEntityPropertyMap)();
    (0, LoadApiSpecList_1.loadApiSpecList)();
}
//# sourceMappingURL=MetaLoader.js.map