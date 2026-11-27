import { NumberParser } from '../src/parsers';
import { describe, test, expect } from '@jest/globals';

const parse = (raw: string) => NumberParser.parse(raw, {});
const parseStrict = (raw: string) => NumberParser.parse(raw, { strict: true });

describe('NumberParser', () => {
    test('Should parse integer', () => {
        expect(parse('13')).toBe(13);
    });

    test('Should parse float with dought', () => {
        expect(parse('23.5')).toBe(23.5);
    });

    test('Should parse float with comma', () => {
        expect(parse('23,5')).toBe(23.5);
    });

    test('Should parse float negative number', () => {
        expect(parse('-3458,1')).toBe(-3458.1);
    });

    test('Should throw an exception in a strict mode for invalid strings', () => {
        expect(() => parseStrict('abc')).toThrow();
    });
});

