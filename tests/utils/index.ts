import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { StatementParser } from '../../src';
import type { ParserOptions } from '../../src';

const DATA_DIR = join(process.cwd(), 'tests', 'data');

export const getStatement = (fileName: string) => readFileSync(join(DATA_DIR, fileName), 'utf8');

export const parseStatement = (rawStatement: string, options?: ParserOptions) => {
    const parser = new StatementParser({ utc: true, ...options })
    return parser.parse(rawStatement);
}

export const getAndParseStatement = (fileName: string, options?: ParserOptions) => {
    return parseStatement(getStatement(fileName), options);
}

export const createStatement = (...lines: string[]) => ['1CClientBankExchange', ...lines, 'КонецФайла'].join('\n');

export const utcDate = (value: string) => new Date(`${value}T00:00:00.000Z`);
