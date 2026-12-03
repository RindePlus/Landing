import { a as renderComponent, d as renderTemplate, ft as __exportAll } from "./server_0Qv-zhm7.mjs";
import { t as createComponent } from "./compiler_Bk845S7G.mjs";
import { t as $$ProductoView } from "./ProductoView_DCyT-Pey.mjs";
//#region src/pages/en/tools/index.astro
var tools_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "ProductoView", $$ProductoView, { "pagina": "herramientas" })}`;
}, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/pages/en/tools/index.astro", void 0);
var $$file = "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/pages/en/tools/index.astro";
var $$url = "/en/tools";
//#endregion
//#region \0virtual:astro:page:src/pages/en/tools/index@_@astro
var page = () => tools_exports;
//#endregion
export { page };
