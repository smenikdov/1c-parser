import { StringParser } from '../src/parsers';
import { describe, test, expect } from '@jest/globals';

const parse = (raw: string, options = {}) => StringParser.parse(raw, options);

describe('StringParser', () => {
    test('Should return same string', () => {
        expect(parse('13')).toBe('13');
        expect(parse('abc')).toBe('abc');
        expect(parse('0')).toBe('0');
    });

    test('Should return null if string equals "0" and enable zeroToNull', () => {
        expect(parse('0', { zeroToNull: true })).toBe(null);
    });
});

