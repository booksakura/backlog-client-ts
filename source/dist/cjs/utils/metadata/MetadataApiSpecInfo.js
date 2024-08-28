"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataApiSpecInfo = void 0;
class MetadataApiSpecInfo {
    options;
    constructor(options) {
        this.options = options;
    }
    get doc_url() {
        return this.options.doc_url;
    }
    get name() {
        return this.options.name;
    }
    get title() {
        return this.options.title;
    }
    get role() {
        return [...this.options.role];
    }
    get method() {
        return this.options.method;
    }
    get endpoint() {
        return this.options.endpoint;
    }
    get deprecated() {
        return this.options.deprecated;
    }
    get entity_path() {
        return this.options.entity_path;
    }
}
exports.MetadataApiSpecInfo = MetadataApiSpecInfo;
//# sourceMappingURL=MetadataApiSpecInfo.js.map