import { AbstractHandler } from "../AbstractHandler";

export class UserIdValidator extends AbstractHandler {
  protected process(record: any): any {
    if (!record.userId || typeof record.userId !== "string") {
      throw new Error("Invalid userId");
    }

    if (record.userId.trim().length === 0) {
      throw new Error("Invalid userId");
    }

    return record;
  }
}