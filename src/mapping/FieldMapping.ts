import { Mapping } from './Mapping.js';

export class FieldMapping {
    private readonly mappingByOriginalName: Map<string, Mapping>;

    constructor(mappings: Mapping[]) {
        this.mappingByOriginalName = new Map();
        this.setupMappingHashTable(mappings);
    }

    public resolveMapping(key: string): Mapping | null {
        const field = this.mappingByOriginalName.get(key);
        return field || null;
    }

    private setupMappingHashTable(mappings: Mapping[]) {
        for (const mapping of mappings) {
            this.mappingByOriginalName.set(mapping.getOriginalName(), mapping);
        }
    }
}

