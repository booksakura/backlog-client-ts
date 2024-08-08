"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogMetadata = void 0;
const ApiSpec_1 = require("../../_metadata/ApiSpec");
const PropertyInfoMap_1 = require("../../_metadata/PropertyInfoMap");
const BacklogApiSpec_1 = require("./BacklogApiSpec");
const BacklogEntityMetadata_1 = require("./BacklogEntityMetadata");
const MetaTypeKey_1 = require("./MetaTypeKey");
class BacklogMetadata {
    getEntityMetadata(key) {
        const meta = (0, PropertyInfoMap_1.getEntityPropertyMetadata)();
        const prop = meta.getEntityProperty(key.getMetaDataPath());
        if (!prop) {
            return this.createEmptyEntityMetadata(key);
        }
        const type_info_list = meta.createMetadataTypeInfo(prop.type_info_list);
        return new BacklogEntityMetadata_1.BacklogEntityMetadata(key, prop.type_name, type_info_list);
    }
    createEmptyEntityMetadata(key) {
        return new BacklogEntityMetadata_1.BacklogEntityMetadata(key !== null && key !== void 0 ? key : new MetaTypeKey_1.MetaTypeKey(""), "", []);
    }
    getApiSpec(endpoint, method) {
        const meta = (0, ApiSpec_1.getApiSpecMetadata)();
        const spec = meta.getApiSpec(endpoint, method);
        if (!spec) {
            return undefined;
        }
        const api_spec_info = meta.createMetadataApiSpecInfo(spec);
        return new BacklogApiSpec_1.BacklogApiSpec(api_spec_info);
    }
}
exports.BacklogMetadata = BacklogMetadata;
//# sourceMappingURL=BacklogMetadata.js.map