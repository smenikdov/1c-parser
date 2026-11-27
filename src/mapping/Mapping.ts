import { StringParser, NumberParser, DateParser } from '../parsers/index.js';
import type { Parser } from '../parsers/index.js';
import type { ParserOptions } from '../types/index.js';

interface MappingOptions {
    multiple?: boolean;
}

interface MappingParams {
    originalName: string;
    newKey: string;
    parser: Parser;
    options?: MappingOptions;
}

export class Mapping {
    private readonly originalName: string;
    private readonly newKey: string;
    private readonly options: MappingOptions;
    private readonly parser: Parser;

    private constructor(params: MappingParams) {
        this.originalName = params.originalName;
        this.newKey = params.newKey;
        this.parser = params.parser;
        this.options = params.options || {};
    }

    static string(originalName: string, newKey: string, options?: MappingOptions) {
        return new Mapping({ originalName, newKey, options, parser: StringParser });
    }

    static number(originalName: string, newKey: string, options?: MappingOptions) {
        return new Mapping({ originalName, newKey, options, parser: NumberParser });
    }

    static date(originalName: string, newKey: string, options?: MappingOptions) {
        return new Mapping({ originalName, newKey, options, parser: DateParser });
    }

    public getOriginalName() {
        return this.originalName;
    }

    public getNewKey() {
        return this.newKey;
    }

    public parseValue(rawValue: string, options: ParserOptions) {
        return this.parser.parse(rawValue, options);
    }

    public isMultiple() {
        return Boolean(this.options.multiple);
    }
}

