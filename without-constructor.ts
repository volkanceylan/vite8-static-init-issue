export class SampleClass {
    static [Symbol.toPrimitive] = "test"
}

console.log("SampleClass[Symbol.toPrimitive]:", SampleClass[Symbol.toPrimitive]);

