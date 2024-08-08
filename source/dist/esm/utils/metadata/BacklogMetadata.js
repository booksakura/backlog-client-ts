import { getApiSpecMetadata } from "../../_metadata/ApiSpec";
import { getEntityPropertyMetadata } from "../../_metadata/PropertyInfoMap";
import { BacklogApiSpec as BacklogApiSpecImpl } from "./BacklogApiSpec";
import { BacklogEntityMetadata as BacklogEntityMetadataImpl } from "./BacklogEntityMetadata";
import { MetaTypeKey as MetaTypeKeyImpl } from "./MetaTypeKey";
export class BacklogMetadata {
    getEntityMetadata(key) {
        const meta = getEntityPropertyMetadata();
        const prop = meta.getEntityProperty(key.getMetaDataPath());
        if (!prop) {
            return this.createEmptyEntityMetadata(key);
        }
        const type_info_list = meta.createMetadataTypeInfo(prop.type_info_list);
        return new BacklogEntityMetadataImpl(key, prop.type_name, type_info_list);
    }
    createEmptyEntityMetadata(key) {
        return new BacklogEntityMetadataImpl(key !== null && key !== void 0 ? key : new MetaTypeKeyImpl(""), "", []);
    }
    getApiSpec(endpoint, method) {
        const meta = getApiSpecMetadata();
        const spec = meta.getApiSpec(endpoint, method);
        if (!spec) {
            return undefined;
        }
        const api_spec_info = meta.createMetadataApiSpecInfo(spec);
        return new BacklogApiSpecImpl(api_spec_info);
    }
}
//# sourceMappingURL=BacklogMetadata.js.map