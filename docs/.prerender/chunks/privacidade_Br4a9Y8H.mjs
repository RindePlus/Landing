import { a as renderComponent, d as renderTemplate, ft as __exportAll } from "./server_0Qv-zhm7.mjs";
import { t as createComponent } from "./compiler_Bk845S7G.mjs";
import { m as PRIVACY_PATH } from "./BaseLayout_7GO32ABn.mjs";
import { n as $$LegalView, t as PRIVACIDAD } from "./legal_C-PfXXNy.mjs";
//#region src/pages/pt/privacidade.astro
var privacidade_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Privacidade,
	file: () => $$file,
	url: () => $$url
});
var $$Privacidade = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "LegalView", $$LegalView, {
		"texto": PRIVACIDAD.pt,
		"paths": PRIVACY_PATH
	})}`;
}, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/pages/pt/privacidade.astro", void 0);
var $$file = "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/pages/pt/privacidade.astro";
var $$url = "/pt/privacidade";
//#endregion
//#region \0virtual:astro:page:src/pages/pt/privacidade@_@astro
var page = () => privacidade_exports;
//#endregion
export { page };
