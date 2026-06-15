import { AbstractHandler } from "../AbstractHandler";

export class CurrencyNormalizer extends AbstractHandler {
  protected process(record: any): any {
    if (!record.currency || typeof record.currency !== "string") {
      throw new Error("Missing currency");
    }

    const currency = record.currency.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(currency)) {
      throw new Error("Invalid currency");
    }

    return {
      ...record,
      currency,
    };
  }
}