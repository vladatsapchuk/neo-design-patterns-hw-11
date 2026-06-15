import * as fs from "fs/promises";
import { AbstractHandler } from "./chain/AbstractHandler";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { AccessLogWriter } from "./mediator/writers/AccessLogWriter";
import { TransactionWriter } from "./mediator/writers/TransactionWriter";
import { ErrorLogWriter } from "./mediator/writers/ErrorLogWriter";
import { RejectedWriter } from "./mediator/writers/RejectedWriter";
import { DataRecord, RecordType } from "./models/DataRecord";

const handlerMap: Record<RecordType, () => AbstractHandler> = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

function isKnownRecordType(type: unknown): type is RecordType {
  return (
    type === "access_log" ||
    type === "transaction" ||
    type === "system_error"
  );
}

async function readRecords(): Promise<unknown[]> {
  const raw = await fs.readFile("src/data/records.json", "utf-8");
  const parsed = JSON.parse(raw);

  if (!Array.isArray(parsed)) {
    throw new Error("records.json must contain an array");
  }

  return parsed;
}

async function main(): Promise<void> {
  const records = await readRecords();

  const mediator = new ProcessingMediator(
    new AccessLogWriter(),
    new TransactionWriter(),
    new ErrorLogWriter(),
    new RejectedWriter()
  );

  for (const record of records) {
    try {
      if (
        typeof record !== "object" ||
        record === null ||
        !isKnownRecordType((record as { type?: unknown }).type)
      ) {
        throw new Error("Unknown or missing record type");
      }

      const type = (record as { type: RecordType }).type;
      const handler = handlerMap[type]();
      const processed = handler.handle(record) as DataRecord;

      mediator.onSuccess(processed);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown processing error";

      mediator.onRejected(record, message);
    }
  }

  await mediator.finalize();

  console.log(`[INFO] Завантажено записів: ${records.length}`);
  console.log(`[INFO] Успішно оброблено: ${mediator.getSuccessCount()}`);
  console.log(`[WARN] Відхилено з помилками: ${mediator.getRejectedCount()}`);
  console.log("[INFO] Звіт збережено у директорії output/");
}

main().catch(error => {
  if (error instanceof Error) {
    console.error(`[FATAL] ${error.message}`);
  } else {
    console.error("[FATAL] Unknown error");
  }
});