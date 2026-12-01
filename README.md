# 1c-parser

Библиотека для парсинга выписок в формате **1CClientBankExchange** (файлы обмена с клиент-банком, используемые в 1С).

Разбирает файл на три части:

- **Заголовок файла** — версия формата, кодировка, отправитель, получатель, период выписки и т.д.
- **Секции расчётных счетов** (`СекцияРасчСчет`) — остатки и обороты по счёту.
- **Секции документов** (`СекцияДокумент`) — платёжные поручения, банковские ордера и другие документы с реквизитами плательщика, получателя, назначением платежа и бюджетными полями.

Официальное описание формата: <https://its.1c.ru/db/metod8dev/content/3262/hdoc>

## Установка

```bash
npm install @vdelo-dev/1c-parser
```

## Быстрый старт

```ts
import { readFileSync } from 'node:fs';
import { StatementParser } from '@vdelo-dev/1c-parser';

const content = readFileSync('statement.txt', 'utf8');

const parser = new StatementParser({ utc: true });
const statement = parser.parse(content);

console.log(statement.version);              // '1.03'
console.log(statement.accounts.length);      // количество секций расчётных счетов
console.log(statement.documents.length);     // количество документов

const [account] = statement.accounts;
console.log(account.accountNumber);          // '40702810325850117328'
console.log(account.openingBalance);         // 108299.87

const [document] = statement.documents;
console.log(document.documentType);          // 'Банковский ордер'
console.log(document.number);                // '106497'
console.log(document.date);                  // Date
console.log(document.amount);                // 105
console.log(document.paymentPurpose);        // назначение платежа
```

Если содержимое не начинается с маркера `1CClientBankExchange`, выбрасывается ошибка `ParseError` с сообщением `File is not valid format`.

## API

### `new StatementParser(options?)`

Создаёт экземпляр парсера. Все опции необязательны.

### `parse(content: string): Statement`

Разбирает текст выписки и возвращает объект `Statement`. Экземпляр можно переиспользовать: состояние сбрасывается при каждом вызове `parse`.

### Опции (`ParserOptions`)

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `strict` | `boolean` | `false` | Бросать `ParseError` при невалидной дате или числе вместо возврата `null` / `NaN`. |
| `utc` | `boolean` | `false` | Создавать даты в UTC. Если `false` — даты создаются в локальной временной зоне. |
| `zeroToNull` | `boolean` | `false` | Преобразовывать строковое значение `'0'` в `null`. |
| `needSkipLine` | `(line: string) => boolean` | — | Вернуть `true`, чтобы пропустить строку. Пустые строки и маркеры файла пропускаются всегда. |
| `onInvalidLine` | `(line: string) => void` | — | Колбэк для строк без разделителя `=`. |
| `onUnkownField` | `(key: string, value: string) => void` | — | Колбэк для полей, отсутствующих в маппинге. |

Пример:

```ts
const parser = new StatementParser({
    utc: true,
    strict: true,
    zeroToNull: true,
    onUnkownField: (key, value) => {
        console.warn(`Неизвестное поле: ${key}=${value}`);
    },
});
```

## Результат парсинга

### `Statement`

| Свойство | Тип | Поле в файле |
| --- | --- | --- |
| `version` | `string` | `ВерсияФормата` |
| `encoding` | `'DOS' \| 'Windows'` | `Кодировка` |
| `sender` | `string?` | `Отправитель` |
| `targetProgram` | `string?` | `Получатель` |
| `creationDate` | `Date?` | `ДатаСоздания` |
| `creationTime` | `string?` | `ВремяСоздания` |
| `startDate` | `Date` | `ДатаНачала` |
| `endDate` | `Date` | `ДатаКонца` |
| `headerAccounts` | `string[]` | `РасчСчет` |
| `headerDocuments` | `string[]` | `Документ` |
| `accounts` | `Account[]` | секции `СекцияРасчСчет` |
| `documents` | `Document[]` | секции `СекцияДокумент` |

### `Account`

| Свойство | Тип | Поле в файле |
| --- | --- | --- |
| `accountNumber` | `string` | `РасчСчет` |
| `startDate` | `Date?` | `ДатаНачала` |
| `endDate` | `Date?` | `ДатаКонца` |
| `openingBalance` | `number` | `НачальныйОстаток` |
| `totalIncoming` | `number` | `ВсегоПоступило` |
| `totalOutgoing` | `number` | `ВсегоСписано` |
| `closingBalance` | `number` | `КонечныйОстаток` |

### `Document`

**Шапка документа и квитанция**

| Свойство | Тип | Поле в файле |
| --- | --- | --- |
| `documentType` | `string` | значение после `СекцияДокумент=` |
| `number` | `string` | `Номер` |
| `date` | `Date` | `Дата` |
| `amount` | `number` | `Сумма` |
| `receiptDate` | `Date?` | `КвитанцияДата` |
| `receiptTime` | `string?` | `КвитанцияВремя` |
| `receiptContent` | `string?` | `КвитанцияСодержание` |

**Плательщик**

| Свойство | Тип | Поле в файле |
| --- | --- | --- |
| `payerBic` | `string` | `ПлательщикБИК` |
| `payerAccount` | `string` | `ПлательщикСчет` |
| `payerInn` | `string?` | `ПлательщикИНН` |
| `payerKpp` | `string?` | `ПлательщикКПП` |
| `payerCorAccount` | `string?` | `ПлательщикКорсчет` |
| `payer` | `string?` | `Плательщик` |
| `payer1`–`payer4` | `string?` | `Плательщик1`–`Плательщик4` |
| `payerAccountNumber` | `string?` | `ПлательщикРасчСчет` |
| `payerBank1`, `payerBank2` | `string?` | `ПлательщикБанк1`, `ПлательщикБанк2` |
| `payerWriteOffDate` | `Date?` | `ДатаСписано` |

**Получатель**

| Свойство | Тип | Поле в файле |
| --- | --- | --- |
| `recipientBic` | `string` | `ПолучательБИК` |
| `recipientAccount` | `string` | `ПолучательСчет` |
| `recipientInn` | `string?` | `ПолучательИНН` |
| `recipientKpp` | `string?` | `ПолучательКПП` |
| `recipientCorAccount` | `string?` | `ПолучательКорсчет` |
| `recipient` | `string?` | `Получатель` |
| `recipient1`–`recipient4` | `string?` | `Получатель1`–`Получатель4` |
| `recipientAccountNumber` | `string?` | `ПолучательРасчСчет` |
| `recipientBank1`, `recipientBank2` | `string?` | `ПолучательБанк1`, `ПолучательБанк2` |
| `recipientEntryDate` | `Date?` | `ДатаПоступило` |

**Назначение и вид платежа**

| Свойство | Тип | Поле в файле |
| --- | --- | --- |
| `paymentPurpose` | `string?` | `НазначениеПлатежа` |
| `paymentPurpose1`–`paymentPurpose6` | `string?` | `НазначениеПлатежа1`–`НазначениеПлатежа6` |
| `paymentType` | `string?` | `ВидПлатежа` |
| `paymentPurposeCode` | `number?` | `КодНазПлатежа` |
| `operationType` | `string?` | `ВидОплаты` |
| `operationId` | `string?` | `Код` |

**Бюджетные реквизиты**

| Свойство | Тип | Поле в файле |
| --- | --- | --- |
| `composerStatus` | `string?` | `СтатусСоставителя` |
| `kbkIndicator` | `string?` | `ПоказательКБК` |
| `okato` | `string?` | `ОКАТО` |
| `basisIndicator` | `string?` | `ПоказательОснования` |
| `periodIndicator` | `string?` | `ПоказательПериода` |
| `numberIndicator` | `string?` | `ПоказательНомера` |
| `dateIndicator` | `Date?` | `ПоказательДаты` |
| `typeIndicator` | `string?` | `ПоказательТипа` |

**Дополнительные реквизиты**

| Свойство | Тип | Поле в файле |
| --- | --- | --- |
| `priority` | `number?` | `Очередность` |
| `acceptTerm` | `number?` | `СрокАкцепта` |
| `accreditationType` | `string?` | `ВидАккредитива` |
| `paymentTerm` | `Date?` | `СрокПлатежа` |
| `paymentCondition1`–`paymentCondition3` | `string?` | `УсловиеОплаты1`–`УсловиеОплаты3` |
| `paymentOnPresentation` | `string?` | `ПлатежПоПредст` |
| `additionalTerms` | `string?` | `ДополнУсловия` |
| `supplierAccountNumber` | `string?` | `НомерСчетаПоставщика` |
| `sendingDocumentsDate` | `Date?` | `ДатаОтсылкиДок` |

