import * as fs from "fs/promises";
import { TransactionRecord } from "../../models/DataRecord";

export class TransactionWriter {
  private lines: string[] = ["timestamp,amount,currency"];

  public write(record: TransactionRecord): void {
    this.lines.push(
      `${record.timestamp},${Number(record.amount).toFixed(2)},${record.currency}`
    );
  }

  public async finalize(): Promise<void> {
    await fs.writeFile("output/transactions.csv", this.lines.join("\n"), "utf-8");
  }
}