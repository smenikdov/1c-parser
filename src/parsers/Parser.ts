import type { ParserOptions } from '../types/index.js';

export interface Parser {
    parse(raw: string, options: ParserOptions): unknown;
}
