import * as fs from "fs/promises";
import { DataRecord } from "../models/DataRecord";
import { AccessLogWriter } from "./writers/AccessLogWriter";
import { TransactionWriter } from "./writers/TransactionWriter";
import { ErrorLogWriter } from "./writers/ErrorLogWriter";
import { RejectedWriter } from "./writers/RejectedWriter";

export class ProcessingMediator {
  private successCount = 0;
  private rejectedCount = 0;

  constructor(
    private accessLogWriter: AccessLogWriter,
    private transactionWriter: TransactionWriter,
    private errorLogWriter: ErrorLogWriter,
    private rejectedWriter: RejectedWriter
  ) {}

  public onSuccess(record: DataRecord): void {
    this.successCount += 1;

    switch (record.type) {
      case "access_log":
        this.accessLogWriter.write(record);
        break;

      case "transaction":
        this.transactionWriter.write(record);
        break;

      case "system_error":
        this.errorLogWriter.write(record);
        break;
    }
  }

  public onRejected(original: unknown, error: string): void {
    this.rejectedCount += 1;
    this.rejectedWriter.write(original, error);
  }

  public async finalize(): Promise<void> {
    await fs.mkdir("output", { recursive: true });

    await Promise.all([
      this.accessLogWriter.finalize(),
      this.transactionWriter.finalize(),
      this.errorLogWriter.finalize(),
      this.rejectedWriter.finalize(),
    ]);
  }

  public getSuccessCount(): number {
    return this.successCount;
  }

  public getRejectedCount(): number {
    return this.rejectedCount;
  }
}