"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerApiSpecMetadata = registerApiSpecMetadata;
exports.getApiSpecMetadata = getApiSpecMetadata;
const BacklogError_1 = require("../errors/BacklogError");
const MetadataApiSpecInfo_1 = require("../utils/metadata/MetadataApiSpecInfo");
const api_spec_list_metadata = new (class {
    constructor() {
        this.init = false;
        this.api_spec_list = [];
    }
    addApiSpec(api_spec_list) {
        this.api_spec_list.push(...api_spec_list);
        this.init = true;
    }
    getApiSpec(endpoint, method) {
        if (!this.init) {
            throw new BacklogError_1.BacklogError("Metadata not loaded: To use metadata, you need to call `loadBacklogMetadata()` beforehand.");
        }
        for (const spec of this.api_spec_list) {
            if (spec.endpoint === endpoint && spec.method === method) {
                return spec;
            }
        }
        return undefined;
    }
    createMetadataApiSpecInfo(api_spec) {
        return new MetadataApiSpecInfo_1.MetadataApiSpecInfo(api_spec);
    }
})();
function registerApiSpecMetadata(callback) {
    api_spec_list_metadata.addApiSpec(callback());
}
function getApiSpecMetadata() {
    return api_spec_list_metadata;
}
//# sourceMappingURL=ApiSpec.js.map