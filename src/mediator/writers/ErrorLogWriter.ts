import * as fs from "fs/promises";
import { SystemErrorRecord } from "../../models/DataRecord";

export class ErrorLogWriter {
  private lines: string[] = [];

  public write(record: SystemErrorRecord): void {
    this.lines.push(JSON.stringify(record));
  }

  public async finalize(): Promise<void> {
    await fs.writeFile("output/errors.jsonl", this.lines.join("\n"), "utf-8");
  }
}