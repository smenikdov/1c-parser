import type { ParserOptions } from '../types/index.js';

export class StringParser {
    static parse(raw: string, options: ParserOptions): string | null {
        if (options.zeroToNull && raw === '0') {
            return null;
        }

        return raw;
    }
}
