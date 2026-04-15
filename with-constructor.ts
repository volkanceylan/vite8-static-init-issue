declare global {
  interface SymbolConstructor {
    readonly customSymbol: unique symbol;
  }
}

(Symbol as any).customSymbol ??= Symbol.for("customSymbol");

export class SampleClass {
    static [Symbol.customSymbol] = {};

    // if constructor is not present, the test passes
    constructor() {
    }
}

console.log("SampleClass[Symbol.customSymbol]:", SampleClass[Symbol.customSymbol]);