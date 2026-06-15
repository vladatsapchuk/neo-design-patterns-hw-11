import * as fs from "fs/promises";
import { DataRecord } from "../../models/DataRecord";

export class RejectedWriter {
  private lines: string[] = [];

  public write(record: DataRecord | unknown, error: string): void {
    this.lines.push(
      JSON.stringify({
        record,
        error,
      })
    );
  }

  public async finalize(): Promise<void> {
    await fs.writeFile("output/rejected.jsonl", this.lines.join("\n"), "utf-8");
  }
}