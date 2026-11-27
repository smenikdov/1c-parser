import { jest, describe, test, expect } from '@jest/globals';
import { StatementParser } from '../src';
import type { ParserOptions } from '../src';
import { 
    getStatement,
    parseStatement,
    getAndParseStatement,
    createStatement,
    utcDate,
} from './utils';

describe('StatementParser', () => {
    test('Should parse document fields', () => {
        const [document] = getAndParseStatement('1.txt').documents;

        expect(document).toMatchObject({
            documentType: 'Банковский ордер',
            date: utcDate('2024-10-21'),
            number: '106497',
            amount: 105,
            payerWriteOffDate: utcDate('2024-10-21'),
            payerAccount: '40702810325850117328',
            payerInn: '2320001470',
            payerKpp: '',
            payer1: 'ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ "АЛЬТАИР"',
            payerAccountNumber: '40702810325850117328',
            payerBank1: 'Филиал "Вектор-Банк"',
            payerBic: '507546382',
            payerCorrAccount: '30101810529434846317',
            recipientAccount: '70601810051957610101',
            recipientInn: '5002224615',
            recipientKpp: '',
            recipient1: 'Филиал "Вектор-Банк"',
            recipientAccountNumber: '70601810051957610101',
            recipientBank1: 'Филиал "Вектор-Банк"',
            recipientBic: '507546382',
            recipientCorrAccount: '30101810529434846317',
            paymentType: '',
            operationType: '17',
            operationId: '',
            composerStatus: '',
            kbkIndicator: '',
            okato: '0',
            basisIndicator: '',
            periodIndicator: '',
            numberIndicator: '0',
            dateIndicator: null,
            typeIndicator: '',
            priority: 5,
            paymentPurpose: 'Комиссия за внешние переводы в рублях за период 21.10.2024-21.10.2024. НДС не облагается',
        });
    });

    test('Should parse header', () => {
        const statement = getAndParseStatement('5.txt');

        expect(statement.version).toBe('1.03');
        expect(statement.encoding).toBe('Windows');
        expect(statement.sender).toBe('Банк Клиент Онлайн');
        expect(statement.targetProgram).toBe('1С:Предприятие');
        expect(statement.creationDate).toEqual(utcDate('2026-02-10'));
        expect(statement.creationTime).toEqual('09:15:14');
        expect(statement.startDate).toEqual(utcDate('2024-02-10'));
        expect(statement.endDate).toEqual(utcDate('2026-02-10'));
        expect(statement.headerAccounts).toEqual(['40703810336703345818']);
        expect(statement.headerDocuments).toEqual(undefined);
    });

    test('Check section counts', () => {
        const statement = getAndParseStatement('2.txt');
        expect(statement.accounts).toHaveLength(1);
        expect(statement.documents).toHaveLength(3);
    });

    test('Should parse account section', () => {
        const [account] = getAndParseStatement('4.txt').accounts;

        expect(account).toEqual({
            accountNumber: '40802810341837746681',
            startDate: utcDate('2025-01-01'),
            endDate: utcDate('2025-07-04'),
            openingBalance: 0,
            totalIncoming: 200544.49,
            totalOutgoing: 200544,
            closingBalance: 0.49,
        });
    });

    test('Should parse extract without account and document sections', () => {
        const statement = getAndParseStatement('empty-extract.txt');

        expect(statement.creationDate).toEqual(utcDate('2025-12-03'));
        expect(statement.accounts).toEqual([]);
        expect(statement.documents).toEqual([]);
    });

    test('Should throw error for invalid format', () => {
        expect(() => parseStatement('')).toThrow();
        expect(() => parseStatement('some content')).toThrow();
    });

    test('Should not throw error for invalid line', () => {
        const rawStatement = createStatement('invalid line')
        expect(() => parseStatement(rawStatement)).not.toThrow();
    });

    test('Should call onUnkownField for unmapped field', () => {
        const rawStatement = createStatement('НеизвестноеПоле=значение');
        const onUnkownField = jest.fn((key: string, value: string) => {});

        parseStatement(rawStatement, { onUnkownField });
        expect(onUnkownField.mock.calls).toHaveLength(1);
        expect(onUnkownField.mock.calls[0]).toEqual(['НеизвестноеПоле', 'значение']);
    });

    test('Should call onInvalidLine for line without delimiter', () => {
        const rawStatement = createStatement('invalid line');
        const onInvalidLine = jest.fn((raw: string) => {});

        parseStatement(rawStatement, { onInvalidLine });
        expect(onInvalidLine.mock.calls).toHaveLength(1);
        expect(onInvalidLine.mock.calls[0]).toEqual(['invalid line']);
    });

    test('Should skip lines matched by needSkipLine', () => {
        const rawStatement = createStatement('ВерсияФормата=1.03', 'Кодировка=Windows');
        const statement = parseStatement(rawStatement, { needSkipLine: (line) => /Версия/.test(line) });

        expect(statement.version).toBeUndefined();
        expect(statement.encoding).toBe('Windows');
    });

    test('Should throw ParseError for invalid date in strict mode', () => {
        const rawStatement = createStatement('ДатаНачала=abc');
        expect(() => parseStatement(rawStatement, { strict: true })).toThrow();
    });
});
