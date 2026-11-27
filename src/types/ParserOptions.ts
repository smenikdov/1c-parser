export interface ParserOptions {
    strict?:        boolean;
    utc?:           boolean;
    zeroToNull?:    boolean;
    needSkipLine?:  (line: string) => boolean;
    onInvalidLine?: (line: string) => void;
    onUnkownField?: (key: string, value: string) => void;
}

