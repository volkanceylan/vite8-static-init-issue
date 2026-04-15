//#region without-constructor.ts
let _Symbol$customSymbol;
Symbol.customSymbol ??= Symbol.for("customSymbol");
var SampleClass = class {
	static {
		_Symbol$customSymbol = Symbol.customSymbol;
	}
	static {
		this[_Symbol$customSymbol] = {};
	}
};
console.log("SampleClass[Symbol.customSymbol]:", SampleClass[Symbol.customSymbol]);
//#endregion
export { SampleClass };
