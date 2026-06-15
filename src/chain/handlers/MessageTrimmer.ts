import { AbstractHandler } from "../AbstractHandler";

export class MessageTrimmer extends AbstractHandler {
  protected process(record: any): any {
    if (!record.message || typeof record.message !== "string") {
      throw new Error("Missing message");
    }

    return {
      ...record,
      message: record.message.trim().slice(0, 255),
    };
  }
}