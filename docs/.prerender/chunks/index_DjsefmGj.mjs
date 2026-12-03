import { a as renderComponent, d as renderTemplate, ft as __exportAll } from "./server_0Qv-zhm7.mjs";
import { t as createComponent } from "./compiler_Bk845S7G.mjs";
import { t as $$HomeView } from "./HomeView_BTTwI_XI.mjs";
//#region src/pages/en/index.astro
var en_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => "/en"
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "HomeView", $$HomeView, {})}`;
}, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/pages/en/index.astro", void 0);
var $$file = "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/pages/en/index.astro";
//#endregion
//#region \0virtual:astro:page:src/pages/en/index@_@astro
var page = () => en_exports;
//#endregion
export { page };
