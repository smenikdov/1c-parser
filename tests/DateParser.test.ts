import { DateParser } from '../src/parsers';
import { describe, test, expect } from '@jest/globals';

const parse = (raw: string) => DateParser.parse(raw, { utc: true });
const parseStrict = (raw: string) => DateParser.parse(raw, { utc: true, strict: true });

describe('DateParser', () => {
    test('Should parse date', () => {
        const date = parse('27.11.2026');
        expect(date).not.toBe(null);
        expect(date!.getDate()).toBe(27);
        expect(date!.getMonth()).toBe(10);
        expect(date!.getFullYear()).toBe(2026);
    });

    test('Should return null for invalid dates', () => {
        const date = parse('abc');
        expect(date).toBe(null);
    });

    test('Should throw an exception in a strict mode for invalid dates', () => {
        expect(() => parseStrict('abc')).toThrow();
    });
});

