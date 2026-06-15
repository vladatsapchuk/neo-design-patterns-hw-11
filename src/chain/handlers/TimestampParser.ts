import { AbstractHandler } from "../AbstractHandler";

export class TimestampParser extends AbstractHandler {
  protected process(record: any): any {
    if (!record.timestamp || typeof record.timestamp !== "string") {
      throw new Error("Missing or invalid timestamp");
    }

    const date = new Date(record.timestamp);

    if (Number.isNaN(date.getTime())) {
      throw new Error("Invalid timestamp");
    }

    return {
      ...record,
      timestamp: date.toISOString(),
    };
  }
}