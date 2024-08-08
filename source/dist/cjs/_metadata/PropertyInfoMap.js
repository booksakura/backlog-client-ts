"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerEntityMetadata = registerEntityMetadata;
exports.getEntityPropertyMetadata = getEntityPropertyMetadata;
const BacklogError_1 = require("../errors/BacklogError");
const MetadataPropertyInfo_1 = require("../utils/metadata/MetadataPropertyInfo");
const MetadataPropertyInfoTypeType_1 = require("../utils/metadata/MetadataPropertyInfoTypeType");
const MetadataTypeInfo_1 = require("../utils/metadata/MetadataTypeInfo");
const entity_property_metadata = new (class {
    constructor() {
        this.init = false;
        this.entity_property = new Map();
    }
    addEntityProperty(entity_property) {
        this.entity_property = new Map([
            ...this.entity_property,
            ...entity_property,
        ]);
        this.init = true;
    }
    getEntityProperty(path) {
        if (!this.init) {
            throw new BacklogError_1.BacklogError("Metadata not loaded: To use metadata, you need to call `loadBacklogMetadata()` beforehand.");
        }
        const prop = this.entity_property.get(path);
        return prop;
    }
    createMetadataTypeInfo(type_info_list) {
        return type_info_list.map((v) => new MetadataTypeInfo_1.MetadataTypeInfo(v.properties.map((p) => new MetadataPropertyInfo_1.MetadataPropertyInfo(p.name, p.types.map((t) => new MetadataPropertyInfoTypeType_1.MetadataPropertyInfoTypeType(t)), p.optional))));
    }
})();
function registerEntityMetadata(callback) {
    entity_property_metadata.addEntityProperty(callback());
}
function getEntityPropertyMetadata() {
    return entity_property_metadata;
}
//# sourceMappingURL=PropertyInfoMap.js.map