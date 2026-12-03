import { a as renderComponent, d as renderTemplate, ft as __exportAll } from "./server_0Qv-zhm7.mjs";
import { t as createComponent } from "./compiler_Bk845S7G.mjs";
import { m as PRIVACY_PATH } from "./BaseLayout_7GO32ABn.mjs";
import { n as $$LegalView, t as PRIVACIDAD } from "./legal_C-PfXXNy.mjs";
//#region src/pages/en/privacy.astro
var privacy_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Privacy,
	file: () => $$file,
	url: () => $$url
});
var $$Privacy = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "LegalView", $$LegalView, {
		"texto": PRIVACIDAD.en,
		"paths": PRIVACY_PATH
	})}`;
}, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/pages/en/privacy.astro", void 0);
var $$file = "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/pages/en/privacy.astro";
var $$url = "/en/privacy";
//#endregion
//#region \0virtual:astro:page:src/pages/en/privacy@_@astro
var page = () => privacy_exports;
//#endregion
export { page };
