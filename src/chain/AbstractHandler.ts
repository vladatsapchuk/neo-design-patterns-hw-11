// Базовий обробник для Chain of Responsibility.
// Кожен handler робить одну маленьку перевірку або зміну,
// а потім передає запис наступному handler-у.
export abstract class AbstractHandler {
  private next: AbstractHandler | null = null;

  public setNext(handler: AbstractHandler): AbstractHandler {
    this.next = handler;
    return handler;
  }

  public handle(record: any): any {
    const processed = this.process(record);

    if (this.next) {
      return this.next.handle(processed);
    }

    return processed;
  }

  protected abstract process(record: any): any;
}