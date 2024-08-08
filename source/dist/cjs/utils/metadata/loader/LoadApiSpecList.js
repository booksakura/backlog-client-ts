"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadApiSpecList = loadApiSpecList;
const ApiSpecList_1 = require("../../../_metadata/ApiSpecList");
let init = false;
function loadApiSpecList() {
    if (init) {
        return;
    }
    init = true;
    (0, ApiSpecList_1.loadMetaData)();
}
//# sourceMappingURL=LoadApiSpecList.js.map