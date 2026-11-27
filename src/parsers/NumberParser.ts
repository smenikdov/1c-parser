import type { ParserOptions } from '../types/index.js';
import { ParseError } from '../errors/index.js';

export class NumberParser {
    static parse(raw: string, options: ParserOptions): number | null {
        const number = parseFloat(raw.replace(',', '.'));

        if (Number.isNaN(number)) {
            if (options.strict) {
                throw new ParseError(`Invalid number: ${raw}`);
            }
            return NaN;
        }

        return number;
    }
}
