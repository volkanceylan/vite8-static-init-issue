//#region with-constructor.ts
let _Symbol$customSymbol;
Symbol.customSymbol ??= Symbol.for("customSymbol");
var SampleClass = class {
	static {
		this[_Symbol$customSymbol] = {};
	}
	constructor() {}
};
console.log("SampleClass[Symbol.customSymbol]:", SampleClass[Symbol.customSymbol]);
//#endregion
export { SampleClass };
