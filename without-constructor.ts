declare global {
  interface SymbolConstructor {
    readonly customSymbol: unique symbol;
  }
}

(Symbol as any).customSymbol ??= Symbol.for("customSymbol");

export class SampleClass {
    static [Symbol.customSymbol] = {};
}

console.log("SampleClass[Symbol.customSymbol]:", SampleClass[Symbol.customSymbol]);

