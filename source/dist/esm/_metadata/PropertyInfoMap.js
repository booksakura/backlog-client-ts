import { BacklogError } from "../errors/BacklogError";
import { MetadataPropertyInfo as MetadataPropertyInfoImpl } from "../utils/metadata/MetadataPropertyInfo";
import { MetadataPropertyInfoTypeType } from "../utils/metadata/MetadataPropertyInfoTypeType";
import { MetadataTypeInfo as MetadataTypeInfoImpl } from "../utils/metadata/MetadataTypeInfo";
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
            throw new BacklogError("Metadata not loaded: To use metadata, you need to call `loadBacklogMetadata()` beforehand.");
        }
        const prop = this.entity_property.get(path);
        return prop;
    }
    createMetadataTypeInfo(type_info_list) {
        return type_info_list.map((v) => new MetadataTypeInfoImpl(v.properties.map((p) => new MetadataPropertyInfoImpl(p.name, p.types.map((t) => new MetadataPropertyInfoTypeType(t)), p.optional))));
    }
})();
export function registerEntityMetadata(callback) {
    entity_property_metadata.addEntityProperty(callback());
}
export function getEntityPropertyMetadata() {
    return entity_property_metadata;
}
//# sourceMappingURL=PropertyInfoMap.js.map