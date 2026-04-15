//#region without-constructor.ts
let _Symbol$toPrimitive;
var SampleClass = class {
	static {
		_Symbol$toPrimitive = Symbol.toPrimitive;
	}
	static {
		this[_Symbol$toPrimitive] = "test";
	}
};
console.log("SampleClass[Symbol.toPrimitive]:", SampleClass[Symbol.toPrimitive]);
//#endregion
export { SampleClass };
