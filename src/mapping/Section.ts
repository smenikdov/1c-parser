import type { ParserOptions } from '../types'
import { Mutation } from './Mutation';
import { FieldMapping } from './FieldMapping';

interface SectionParams {
    startMarker: string;
    endMarker: string;
    fieldMapping: FieldMapping;
}

interface ResolveParams {
    key: string;
    value: string;
    options: ParserOptions;
}

export class Section {
    private readonly startMarker: string;
    private readonly endMarker: string;
    private readonly fieldMapping: FieldMapping;

    constructor(params: SectionParams) {
        this.startMarker = params.startMarker;
        this.endMarker = params.endMarker;
        this.fieldMapping = params.fieldMapping;
    }

    public isStart(line: string) {
        return line.startsWith(this.startMarker);
    }

    public isEnd(line: string) {
        return line.startsWith(this.endMarker);
    }

    public resolve({ key, value, options }: ResolveParams) {
        const mapping = this.fieldMapping.resolveMapping(key);
        if (!mapping) {
            if (options.onUnkownField) {
                options.onUnkownField(key, value);
            }
            return null;
        }

        const newKey = mapping.getNewKey();
        const parsedValue = mapping.parseValue(value, options);

        if (mapping.isMultiple()) {
            return Mutation.array(newKey, parsedValue);
        }

        return Mutation.scalar(newKey, parsedValue);
    }
}
