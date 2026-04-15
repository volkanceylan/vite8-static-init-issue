//#region with-constructor.ts
let _Symbol$toPrimitive;
var SampleClass = class {
	static {
		this[_Symbol$toPrimitive] = "test";
	}
	constructor() {}
};
console.log("SampleClass[Symbol.toPrimitive]:", SampleClass[Symbol.toPrimitive]);
//#endregion
export { SampleClass };
