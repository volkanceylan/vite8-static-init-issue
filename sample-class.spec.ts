import { SampleClass } from "./sample-class";

describe("Static Init", () => {
    it("should have a custom symbol", () => {
        new SampleClass();
        expect((SampleClass as any)[Symbol.customSymbol]).toBeDefined();
    });
});