export class SampleClass {
    static [Symbol.toPrimitive] = "test"

    constructor() {
    }
}

console.log("SampleClass[Symbol.toPrimitive]:", SampleClass[Symbol.toPrimitive]);

