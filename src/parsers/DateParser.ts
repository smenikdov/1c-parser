import type { ParserOptions } from '../types/index.js';
import { ParseError } from '../errors/index.js';

export class DateParser {
    static parse(raw: string, options: ParserOptions): Date | null {
        if (!raw || raw === '0') {
            return null;
        }

        const [day, month, year] = raw.split('.').map(Number);
        if (day === undefined || month === undefined || year === undefined) {
            this.onInvalidDate(raw, options)
            return null;
        }

        const date = options.utc
            ? this.utcDate(year, month - 1, day)
            : this.localDate(year, month - 1, day);

        if (Number.isNaN(date.getTime())) {
            this.onInvalidDate(raw, options)
            return null;
        }

        return date;
    }

    static onInvalidDate(raw: string, options: ParserOptions) {
        if (options.strict) {
            throw new ParseError(`Invalid date: ${raw}`);
        }
    }

    static utcDate(year: number, monthIndex: number, day: number = 1): Date {
        return new Date(Date.UTC(year, monthIndex, day));
    }

    static localDate(year: number, monthIndex: number, day: number = 1): Date {
        return new Date(year, monthIndex, day);
    }
}
