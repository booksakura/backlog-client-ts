"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogResponseFile = void 0;
class BacklogResponseFile {
    options;
    constructor(options) {
        this.options = options;
    }
    text() {
        return this.options.response.text();
    }
    json() {
        return this.options.response.json();
    }
    blob() {
        return this.options.response.blob();
    }
    arrayBuffer() {
        return this.options.response.arrayBuffer();
    }
}
exports.BacklogResponseFile = BacklogResponseFile;
//# sourceMappingURL=BacklogResponseFile.js.map