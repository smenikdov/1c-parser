import { Mutation } from '../src/mapping';
import { describe, test, expect } from '@jest/globals';

describe('Mutation', () => {
    test('Should set scalar value', () => {
        const obj = {};
        Mutation.scalar('name', 'Иван').apply(obj);
        expect(obj).toEqual({ name: 'Иван' });
    });

    test('Should create array and push first value', () => {
        const obj = {};
        Mutation.array('items', 1).apply(obj);
        expect(obj).toEqual({ items: [1] });
    });

    test('Should append value to existing array', () => {
        const obj = { items: [1] };
        Mutation.array('items', 2).apply(obj);
        expect(obj).toEqual({ items: [1, 2] });
    });
});
