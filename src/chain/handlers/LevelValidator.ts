import { AbstractHandler } from "../AbstractHandler";

const allowedLevels = ["info", "warning", "critical"];

export class LevelValidator extends AbstractHandler {
  protected process(record: any): any {
    if (!record.level || typeof record.level !== "string") {
      throw new Error("Missing level");
    }

    if (!allowedLevels.includes(record.level)) {
      throw new Error("Invalid level");
    }

    return record;
  }
}