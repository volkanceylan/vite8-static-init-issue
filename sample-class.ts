import { useCustomSymbol } from "./custom-symbol";

export class SampleClass {
    static [Symbol.customSymbol] = {}; static { useCustomSymbol(this); }

    // if constructor is not present, the test passes
    constructor() {
    }
}

// *** Transformed output from vitest --ui when constructor is PRESENT ***
// __vite_ssr_exportName__("SampleClass", () => { try { return SampleClass } catch {} });
// const __vite_ssr_import_0__ = await __vite_ssr_import__("/custom-symbol.ts", {"importedNames":["useCustomSymbol"]});
// 
// let _Symbol$customSymbol;
// class SampleClass {
// 	static {
// 		this[_Symbol$customSymbol] = {};
// 	}
// 	static {
// 		(0,__vite_ssr_import_0__.useCustomSymbol)(this);
// 	}
// 	// if constructor is not present, the test passes
// 	constructor() {}
// }

// *** Transformed output from vitest --ui when constructor is NOT PRESENT ***
// __vite_ssr_exportName__("SampleClass", () => { try { return SampleClass } catch {} });
// const __vite_ssr_import_0__ = await __vite_ssr_import__("/custom-symbol.ts", {"importedNames":["useCustomSymbol"]});
// 
// let _Symbol$customSymbol;
// class SampleClass {
// 	static {
// 		_Symbol$customSymbol = Symbol.customSymbol;
// 	}
// 	static {
// 		this[_Symbol$customSymbol] = {};
// 	}
// 	static {
// 		(0,__vite_ssr_import_0__.useCustomSymbol)(this);
// 	}
// }