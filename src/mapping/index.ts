import { FieldMapping } from './FieldMapping.js';
import { Mapping } from './Mapping.js';
import { Section } from './Section.js';
import { FILE_START_MARKER, FILE_END_MARKER } from '../constants/patterns.js';
export { Mutation } from './Mutation.js';

export const HEADER_SECTION = new Section({
    startMarker: FILE_START_MARKER,
    endMarker: FILE_END_MARKER,

    fieldMapping: new FieldMapping([
        Mapping.string('ВерсияФормата', 'version'),
        Mapping.string('Кодировка', 'encoding'),
        Mapping.string('Отправитель', 'sender'),
        Mapping.string('Получатель', 'targetProgram'),
        Mapping.date('ДатаСоздания', 'creationDate'),
        Mapping.string('ВремяСоздания', 'creationTime'),
        Mapping.date('ДатаНачала', 'startDate'),
        Mapping.date('ДатаКонца', 'endDate'),
        Mapping.string('РасчСчет', 'headerAccounts', { multiple: true }),
        Mapping.string('Документ', 'headerDocuments', { multiple: true }),
    ]),
})

export const ACCOUNT_SECTION = new Section({
    startMarker: 'СекцияРасчСчет',
    endMarker: 'КонецРасчСчет',

    fieldMapping: new FieldMapping([
        Mapping.date('ДатаНачала', 'startDate'),
        Mapping.date('ДатаКонца', 'endDate'),
        Mapping.string('РасчСчет', 'accountNumber'),
        Mapping.number('НачальныйОстаток', 'openingBalance'),
        Mapping.number('ВсегоПоступило', 'totalIncoming'),
        Mapping.number('ВсегоСписано', 'totalOutgoing'),
        Mapping.number('КонечныйОстаток', 'closingBalance'),
    ]),
})

export const DOCUMENT_SECTION = new Section({
    startMarker: 'СекцияДокумент=',
    endMarker: 'КонецДокумента',

    fieldMapping: new FieldMapping([
        // Шапка платежного документа
        Mapping.string('Номер', 'number'),
        Mapping.date('Дата', 'date'),
        Mapping.number('Сумма', 'amount'),

        // Квитанция по платежному документу
        Mapping.date('КвитанцияДата', 'receiptDate'),
        Mapping.string('КвитанцияВремя', 'receiptTime'),
        Mapping.string('КвитанцияСодержание', 'receiptContent'),

        // Реквизиты плательщика
        Mapping.string('ПлательщикБИК', 'payerBic'),
        Mapping.string('ПлательщикСчет', 'payerAccount'),
        Mapping.string('ПлательщикИНН', 'payerInn'),
        Mapping.string('ПлательщикКПП', 'payerKpp'),
        Mapping.string('ПлательщикКорсчет', 'payerCorrAccount'),
        Mapping.string('Плательщик', 'payer'),
        Mapping.string('Плательщик1', 'payer1'),
        Mapping.string('Плательщик2', 'payer2'),
        Mapping.string('Плательщик3', 'payer3'),
        Mapping.string('Плательщик4', 'payer4'),
        Mapping.string('ПлательщикРасчСчет', 'payerAccountNumber'),
        Mapping.string('ПлательщикБанк1', 'payerBank1'),
        Mapping.string('ПлательщикБанк2', 'payerBank2'),
        Mapping.date('ДатаСписано', 'payerWriteOffDate'),

        // Реквизиты получателя
        Mapping.string('ПолучательБИК', 'recipientBic'),
        Mapping.string('ПолучательСчет', 'recipientAccount'),
        Mapping.string('ПолучательИНН', 'recipientInn'),
        Mapping.string('ПолучательКПП', 'recipientKpp'),
        Mapping.string('ПолучательКорсчет', 'recipientCorrAccount'),
        Mapping.string('Получатель', 'recipientName'),
        Mapping.string('Получатель1', 'recipient1'),
        Mapping.string('Получатель2', 'recipient2'),
        Mapping.string('Получатель3', 'recipient3'),
        Mapping.string('Получатель4', 'recipient4'),
        Mapping.string('ПолучательРасчСчет', 'recipientAccountNumber'),
        Mapping.string('ПолучательБанк1', 'recipientBank1'),
        Mapping.string('ПолучательБанк2', 'recipientBank2'),
        Mapping.date('ДатаПоступило', 'recipientEntryDate'),

        // Реквизиты платежа
        Mapping.string('НазначениеПлатежа', 'paymentPurpose'),
        Mapping.string('НазначениеПлатежа1', 'paymentPurpose1'),
        Mapping.string('НазначениеПлатежа2', 'paymentPurpose2'),
        Mapping.string('НазначениеПлатежа3', 'paymentPurpose3'),
        Mapping.string('НазначениеПлатежа4', 'paymentPurpose4'),
        Mapping.string('НазначениеПлатежа5', 'paymentPurpose5'),
        Mapping.string('НазначениеПлатежа6', 'paymentPurpose6'),
        Mapping.string('ВидПлатежа', 'paymentType'),
        Mapping.number('КодНазПлатежа', 'paymentPurposeCode'),
        Mapping.string('ВидОплаты', 'operationType'),
        Mapping.string('Код', 'operationId'),

        // Дополнительные реквизиты для платежей в бюджетную систему Российской Федерации
        Mapping.string('СтатусСоставителя', 'composerStatus'),
        Mapping.string('ПоказательКБК', 'kbkIndicator'),
        Mapping.string('ОКАТО', 'okato'),
        Mapping.string('ПоказательОснования', 'basisIndicator'),
        Mapping.string('ПоказательПериода', 'periodIndicator'),
        Mapping.string('ПоказательНомера', 'numberIndicator'),
        Mapping.date('ПоказательДаты', 'dateIndicator'),
        Mapping.string('ПоказательТипа', 'typeIndicator'),

        // Дополнительные реквизиты для отдельных видов документов
        Mapping.number('Очередность', 'priority'),
        Mapping.number('СрокАкцепта', 'acceptTerm'),
        Mapping.string('ВидАккредитива', 'accreditationType'),
        Mapping.date('СрокПлатежа', 'paymentTerm'),
        Mapping.string('УсловиеОплаты1', 'paymentCondition1'),
        Mapping.string('УсловиеОплаты3', 'paymentCondition3'),
        Mapping.string('УсловиеОплаты2', 'paymentCondition2'),
        Mapping.string('ПлатежПоПредст', 'paymentOnPresentation'),
        Mapping.string('ДополнУсловия', 'additionalTerms'),
        Mapping.string('НомерСчетаПоставщика', 'supplierAccountNumber'),
        Mapping.date('ДатаОтсылкиДок', 'sendingDocumentsDate'),
    ]),
})

