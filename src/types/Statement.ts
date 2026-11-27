export interface Document {
    documentType: string;
    number: string;
    date: Date;
    amount: number;

    receiptDate?: Date,
    receiptTime?: string,
    receiptContent?: string,

    payerBic: string;
    payerAccount: string;
    payerInn?: string;
    payerKpp?: string;
    payerCorrAccount?: string;
    payer?: string;
    payer1?: string;
    payer2?: string;
    payer3?: string;
    payer4?: string;
    payerAccountNumber?: string;
    payerBank1?: string;
    payerBank2?: string;
    payerWriteOffDate?: Date;


    recipientBic: string;
    recipientAccount: string;
    recipientInn?: string;
    recipientKpp?: string;
    recipientCorrAccount?: string;
    recipientName?: string;
    recipient1?: string;
    recipient2?: string;
    recipient3?: string;
    recipient4?: string;
    recipientAccountNumber?: string;
    recipientBank1?: string;
    recipientBank2?: string;
    recipientEntryDate?: Date;

    paymentPurpose?: string;
    paymentPurpose1?: string;
    paymentPurpose2?: string;
    paymentPurpose3?: string;
    paymentPurpose4?: string;
    paymentPurpose5?: string;
    paymentPurpose6?: string;
    paymentType?: string;
    paymentPurposeCode?: number;
    operationType?: string;
    operationId?: string;

    composerStatus?: string;
    kbkIndicator?: string;
    okato?: string;
    basisIndicator?: string;
    periodIndicator?: string;
    numberIndicator?: string;
    dateIndicator?: Date;
    typeIndicator?: string;

    priority?: number;
    acceptTerm?: number;
    accreditationType?: string;
    paymentTerm?: Date;
    paymentCondition1?: string;
    paymentCondition3?: string;
    paymentCondition2?: string;
    paymentOnPresentation?: string;
    additionalTerms?: string;
    supplierAccountNumber?: string;
    sendingDocumentsDate?: Date;
}

export interface Account {
    accountNumber: string;
    startDate?: Date;
    endDate?: Date;
    openingBalance: number;
    totalIncoming: number;
    totalOutgoing: number;
    closingBalance: number;
}

export interface Statement {
    version: string;
    encoding: 'DOS' | 'Windows';
    sender?: string;
    targetProgram?: string;
    creationDate?: Date;
    creationTime?: string;
    startDate: Date;
    endDate: Date;
    headerAccounts: string[];
    headerDocuments: string[];
    accounts: Account[];
    documents: Document[];
}

