import type { Document, Account, Statement, ParserOptions } from '../types/index.js';
import { ParseError } from '../errors/index.js';
import {
    HEADER_SECTION,
    ACCOUNT_SECTION,
    DOCUMENT_SECTION,
} from '../mapping/index.js';
import {
    FILE_START_MARKER,
    FILE_END_MARKER,
    FIELD_DELIMITER,
} from '../constants/patterns.js';

export class StatementParser {
    private readonly options: ParserOptions;

    private header: Record<string, unknown> = {};
    private accounts: Partial<Account>[] = [];
    private documents: Partial<Document>[] = [];
    private currentAccount: Partial<Account> | null = null;
    private currentDocument: Partial<Document> | null = null;

    constructor(options: ParserOptions = {}) {
        this.options = options;
    }

    parse(content: string): Statement {
        this.reset();
        this.assertValidFormat(content);

        for (const rawLine of content.split('\n')) {
            const line = rawLine.trim();
            this.processLine(line);
        }

        return this.buildData();
    }

    private assertValidFormat(content: string): void {
        if (!content.startsWith(FILE_START_MARKER)) {
            throw new ParseError('File is not valid format');
        }
    }

    private reset(): void {
        this.header = {};
        this.accounts = [];
        this.documents = [];
        this.currentAccount = null;
        this.currentDocument = null;
    }

    private processLine(line: string): void {
        if (this.needSkipLine(line)) {
            return;
        }

        if (DOCUMENT_SECTION.isEnd(line)) {
            this.currentDocument = null;
            return;
        }

        if (ACCOUNT_SECTION.isEnd(line)) {
            this.currentAccount = null;
            return;
        }

        if (DOCUMENT_SECTION.isStart(line)) {
            const documentType = line.split(FIELD_DELIMITER)[1]!.trim();
            this.currentDocument = { documentType };
            this.documents.push(this.currentDocument);
            return;
        }

        if (ACCOUNT_SECTION.isStart(line)) {
            this.currentAccount = {};
            this.accounts.push(this.currentAccount);
            return;
        }

        if (line.includes(FIELD_DELIMITER)) {
            const [key, value] = line.split(FIELD_DELIMITER).map((s) => s.trim());
            this.processKeyValue(key!, value!);
            return;
        }

        if (this.options.onInvalidLine) {
            this.options.onInvalidLine(line);
        }
    }

    private needSkipLine(line: string) {
        const isNeedSkipByDefault = !line
            || line === FILE_START_MARKER
            || line === FILE_END_MARKER;

        if (isNeedSkipByDefault) {
            return true;
        }

        if (this.options.needSkipLine) {
            return this.options.needSkipLine(line);
        }

        return false;
    }

    private processKeyValue(key: string, value: string): void {
        let section = HEADER_SECTION;
        let object = this.header;

        if (this.currentDocument) {
            section = DOCUMENT_SECTION;
            object = this.currentDocument;
        }

        if (this.currentAccount) {
            section = ACCOUNT_SECTION;
            object = this.currentAccount;
        }

        const mutation = section.resolve({ key, value, options: this.options });
        if (mutation) {
            mutation.apply(object);
        }
    }

    private buildData(): Statement {
        return {
            ...this.header,
            accounts:  this.accounts,
            documents: this.documents,
        } as Statement;
    }
}

