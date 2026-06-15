import { AbstractHandler } from "../AbstractHandler";

export class AmountParser extends AbstractHandler {
  protected process(record: any): any {
    if (record.amount === undefined || record.amount === null) {
      throw new Error("Missing required field 'amount'");
    }

    const amount =
      typeof record.amount === "string"
        ? Number.parseFloat(record.amount)
        : record.amount;

    if (typeof amount !== "number" || Number.isNaN(amount)) {
      throw new Error("Invalid amount");
    }

    return {
      ...record,
      amount,
    };
  }
}