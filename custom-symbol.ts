declare global {
  interface SymbolConstructor {
    readonly customSymbol: unique symbol;
  }
}

(Symbol as any).customSymbol ??= Symbol.for("Serenity.customSymbol");

export function useCustomSymbol(type: { [Symbol.customSymbol]: any, name: string }) {
    if (!type[Symbol.customSymbol])
        throw `useCustomSymbol is called on type "${type.name}" that does not have a static [Symbol.customSymbol] property!`;
}