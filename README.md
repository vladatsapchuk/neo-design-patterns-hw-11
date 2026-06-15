# neo-design-patterns-hw-11

# Design Patterns HW11

## Patterns

This project demonstrates:

- Chain of Responsibility
- Mediator

## Chain of Responsibility

Each record type has its own processing chain:

- access_log:
  - TimestampParser
  - UserIdValidator
  - IpValidator

- transaction:
  - TimestampParser
  - AmountParser
  - CurrencyNormalizer

- system_error:
  - TimestampParser
  - LevelValidator
  - MessageTrimmer

Each handler validates or transforms one part of the record.

## Mediator

`ProcessingMediator` centralizes saving logic.

It receives successful or rejected records and sends them to the correct writer:

- access logs → output/access_logs.json
- transactions → output/transactions.csv
- system errors → output/errors.jsonl
- rejected records → output/rejected.jsonl

## Run

```bash
npm install
npx ts-node src/main.ts