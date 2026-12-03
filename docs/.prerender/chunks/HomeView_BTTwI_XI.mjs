import { a as renderComponent, d as renderTemplate, f as maybeRenderHead } from "./server_0Qv-zhm7.mjs";
import { t as createComponent } from "./compiler_Bk845S7G.mjs";
import { a as conIdioma, b as renderScript, c as GUIA_PATH, d as IA_PATH, g as urlDe, h as idiomaDe, i as DICTIONARIES, l as HERRAMIENTAS_PATH, n as ChatIa, o as useI18n, p as NOVEDADES_PATH, t as $$BaseLayout, x as createAstro } from "./BaseLayout_7GO32ABn.mjs";
import { a as AguaUtil, c as AvisoWhatsApp, d as MapaNdvi, g as useIntersectionObserver, h as Reveal, i as InstallApp, l as Clima, m as CampoHero, n as CtaFinal, o as Alertas, p as Ventana, r as Hero, t as Benefits, u as Fertilizacion } from "./HomePage_bkD0453V.mjs";
import { t as SubNav_default } from "./SubNav_D6NbtGjA.mjs";
/* empty css                     */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { LuChevronDown, LuCloudSun, LuFlaskConical, LuLayoutDashboard, LuSprout, LuTarget, LuX } from "react-icons/lu";
import { PiArrowRight, PiArrowUpRight, PiCheckBold } from "react-icons/pi";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
//#region src/assets/related companies/altina.webp
var altina_default = new Proxy({
	"src": "/assets/altina.D72TeWIY.webp",
	"width": 293,
	"height": 79,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/altina.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/altina.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/altina.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/chiaraviglio.webp
var chiaraviglio_default = new Proxy({
	"src": "/assets/chiaraviglio.D5ATczAu.webp",
	"width": 286,
	"height": 103,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/chiaraviglio.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/chiaraviglio.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/chiaraviglio.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/prome.webp
var prome_default = new Proxy({
	"src": "/assets/prome.5FniIVDV.webp",
	"width": 209,
	"height": 102,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/prome.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/prome.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/prome.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/munira.webp
var munira_default = new Proxy({
	"src": "/assets/munira.CDqGwOiT.webp",
	"width": 181,
	"height": 124,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/munira.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/munira.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/munira.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/chiaratech.webp
var chiaratech_default = new Proxy({
	"src": "/assets/chiaratech.COnGytbE.webp",
	"width": 213,
	"height": 114,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/chiaratech.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/chiaratech.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/chiaratech.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/aaas.webp
var aaas_default = new Proxy({
	"src": "/assets/aaas.u1JfyPYy.webp",
	"width": 255,
	"height": 92,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/aaas.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/aaas.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/aaas.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/kimzza.webp
var kimzza_default = new Proxy({
	"src": "/assets/kimzza.BJDxL6va.webp",
	"width": 278,
	"height": 80,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/kimzza.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/kimzza.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/kimzza.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/conci.webp
var conci_default = new Proxy({
	"src": "/assets/conci.Bx9g9Lwk.webp",
	"width": 294,
	"height": 100,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/conci.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/conci.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/conci.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/aapresid.webp
var aapresid_default = new Proxy({
	"src": "/assets/aapresid.BA1I7IwR.webp",
	"width": 378,
	"height": 79,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/aapresid.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/aapresid.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/aapresid.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/halcon.webp
var halcon_default = new Proxy({
	"src": "/assets/halcon.DN1yuihX.webp",
	"width": 279,
	"height": 112,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/halcon.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/halcon.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/halcon.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/biored.webp
var biored_default = new Proxy({
	"src": "/assets/biored.DA-YriaL.webp",
	"width": 206,
	"height": 148,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/biored.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/biored.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/biored.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/agroconsultor.webp
var agroconsultor_default = new Proxy({
	"src": "/assets/agroconsultor.CYfed51h.webp",
	"width": 464,
	"height": 90,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/agroconsultor.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/agroconsultor.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/agroconsultor.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/biozelen.webp
var biozelen_default = new Proxy({
	"src": "/assets/biozelen.BjK4s8bH.webp",
	"width": 197,
	"height": 166,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/biozelen.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/biozelen.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/biozelen.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/related companies/speedagro.webp
var speedagro_default = new Proxy({
	"src": "/assets/speedagro.nPAIZFxX.webp",
	"width": 438,
	"height": 80,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/speedagro.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/speedagro.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/related companies/speedagro.webp");
	}
	return target[name];
} });
//#endregion
//#region src/components/TrustedCompanies.jsx
var ESCALA = 1.12;
var altoDe = (company) => Math.round(company.h * ESCALA);
var anchoDe = (company) => {
	const { width, height } = company.logo ?? {};
	return width && height ? Math.round(altoDe(company) * width / height) : void 0;
};
var TrustedCompanies = () => {
	const t = useI18n().dict.trusted;
	const carouselRef = useRef(null);
	const companies = [
		{
			id: 0,
			logo: altina_default,
			name: "Altina",
			h: 41
		},
		{
			id: 1,
			logo: chiaraviglio_default,
			name: "Chiaraviglio Hnos",
			h: 46
		},
		{
			id: 2,
			logo: prome_default,
			name: "Prome AgroNegocios",
			h: 54
		},
		{
			id: 3,
			logo: munira_default,
			name: "Munira Foods",
			mono: true,
			h: 64
		},
		{
			id: 4,
			logo: chiaratech_default,
			name: "Chiara Tech",
			h: 57
		},
		{
			id: 5,
			logo: aaas_default,
			name: "Agro Assistance Service",
			h: 47
		},
		{
			id: 6,
			logo: kimzza_default,
			name: "Kimzza",
			h: 42
		},
		{
			id: 7,
			logo: conci_default,
			name: "Conci Riego",
			mono: true,
			h: 45
		},
		{
			id: 8,
			logo: aapresid_default,
			name: "Aapresid",
			h: 40
		},
		{
			id: 10,
			logo: halcon_default,
			name: "Halcón",
			h: 50
		},
		{
			id: 11,
			logo: biored_default,
			name: "BioRed",
			h: 66
		},
		{
			id: 12,
			logo: agroconsultor_default,
			name: "Agroconsultor",
			h: 40
		},
		{
			id: 13,
			logo: biozelen_default,
			name: "Bio Zelen",
			h: 74
		},
		{
			id: 14,
			logo: speedagro_default,
			name: "SpeedAgro",
			h: 34
		}
	];
	const duplicatedCompanies = [...companies, ...companies];
	useEffect(() => {
		const carousel = carouselRef.current;
		if (!carousel) return;
		let animationId;
		let position = 0;
		const speed = 60;
		let isDragging = false;
		let startX = 0;
		let dragOffset = 0;
		let lastTime = performance.now();
		const clampPosition = () => {
			const half = carousel.scrollWidth / 2;
			if (position <= -half) position += half;
			if (position > 0) position -= half;
		};
		const animate = (now) => {
			const dt = (now - lastTime) / 1e3;
			lastTime = now;
			if (!isDragging) {
				position -= speed * dt;
				clampPosition();
				carousel.style.transform = `translateX(${position}px)`;
			}
			animationId = requestAnimationFrame(animate);
		};
		const getX = (e) => e.touches ? e.touches[0].clientX : e.clientX;
		const onStart = (e) => {
			isDragging = true;
			startX = getX(e);
			dragOffset = position;
			carousel.style.cursor = "grabbing";
		};
		const onMove = (e) => {
			if (!isDragging) return;
			const delta = getX(e) - startX;
			position = dragOffset + delta;
			clampPosition();
			carousel.style.transform = `translateX(${position}px)`;
		};
		const onEnd = () => {
			isDragging = false;
			carousel.style.cursor = "grab";
		};
		carousel.style.cursor = "grab";
		carousel.addEventListener("mousedown", onStart);
		window.addEventListener("mousemove", onMove);
		window.addEventListener("mouseup", onEnd);
		carousel.addEventListener("touchstart", onStart, { passive: true });
		window.addEventListener("touchmove", onMove, { passive: true });
		window.addEventListener("touchend", onEnd);
		animationId = requestAnimationFrame(animate);
		return () => {
			cancelAnimationFrame(animationId);
			carousel.removeEventListener("mousedown", onStart);
			window.removeEventListener("mousemove", onMove);
			window.removeEventListener("mouseup", onEnd);
			carousel.removeEventListener("touchstart", onStart);
			window.removeEventListener("touchmove", onMove);
			window.removeEventListener("touchend", onEnd);
		};
	}, []);
	return /* @__PURE__ */ jsx("section", {
		className: "trusted-companies-section",
		children: /* @__PURE__ */ jsxs("div", {
			className: "trusted-companies-container",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "trusted-companies-title",
				children: t.title
			}), /* @__PURE__ */ jsx("div", {
				className: "carousel-wrapper",
				children: /* @__PURE__ */ jsx("div", {
					className: "carousel-track",
					ref: carouselRef,
					children: duplicatedCompanies.map((company, index) => /* @__PURE__ */ jsx("div", {
						className: `company-logo ${company.mono ? "company-logo--mono" : ""}`,
						children: /* @__PURE__ */ jsx("img", {
							src: urlDe(company.logo),
							alt: company.name,
							width: anchoDe(company),
							height: altoDe(company),
							loading: "lazy",
							decoding: "async",
							style: { "--alto-logo": `${altoDe(company)}px` }
						})
					}, `${company.id}-${index}`))
				})
			})]
		})
	});
};
var TrustedCompanies_default = conIdioma(TrustedCompanies);
//#endregion
//#region src/data/impactoDatos.js
var IMPACTO_CAMPANA = "2025/26";
var PORCENTAJE_BRECHAS = .15;
var RANGO_BRECHAS = [.1, .25];
var CULTIVOS_IMPACTO = [
	{
		id: "maiz",
		hectareas: 43524,
		rindeKgHa: 9052,
		analisis: 1155,
		co2: {
			fijado: 3.442,
			suelo: 2.031,
			estable: .3463
		}
	},
	{
		id: "soja",
		hectareas: 32837,
		rindeKgHa: 3629,
		analisis: 388,
		co2: {
			fijado: 4.246,
			suelo: 2.819,
			estable: .4348
		}
	},
	{
		id: "trigo",
		hectareas: 16859,
		rindeKgHa: 4762,
		analisis: 515,
		co2: {
			fijado: 4.19,
			suelo: 2.77,
			estable: .4783
		}
	},
	{
		id: "girasol",
		hectareas: 7956,
		rindeKgHa: 2230,
		analisis: 193,
		co2: {
			fijado: 5.34,
			suelo: 3.871,
			estable: .6311
		}
	}
];
var HA_OTROS_CULTIVOS = 10143;
var HISTORIA = {
	hectareas: 708334,
	ciclos: 11393,
	lotes: 6885,
	empresas: 408,
	campanas: 21,
	desde: "2005/06",
	hasta: "2025/26",
	enCurso: "2026/27",
	hectareasUnicas: 444e3
};
var T_CO2_POR_AUTO = 4.4;
var suma = (f) => CULTIVOS_IMPACTO.reduce((t, c) => t + f(c), 0);
var granoExtraT = (c, pct = PORCENTAJE_BRECHAS) => c.hectareas * c.rindeKgHa * pct / 1e3;
var HA_TOTAL = suma((c) => c.hectareas) + HA_OTROS_CULTIVOS;
var ANALISIS_SUELO = suma((c) => c.analisis) + 153;
var GRANO_T = suma((c) => granoExtraT(c));
var GRANO_RANGO_T = RANGO_BRECHAS.map((p) => suma((c) => granoExtraT(c, p)));
var CO2_FIJADO = suma((c) => granoExtraT(c) * c.co2.fijado);
var CO2_SUELO = suma((c) => granoExtraT(c) * c.co2.suelo);
var CO2_ESTABLE = suma((c) => granoExtraT(c) * c.co2.estable);
redondearA(CO2_ESTABLE / T_CO2_POR_AUTO, 100);
function redondearA(n, paso) {
	return Math.round(n / paso) * paso;
}
var truncarA = (n, paso) => Math.floor(n / paso) * paso;
var redondearPar = (n) => {
	const r = Math.round(n);
	return Math.abs(n % 1) === .5 && r % 2 !== 0 ? r - 1 : r;
};
var significativas = (n, cifras = 2) => {
	return redondearA(n, 10 ** Math.max(0, Math.floor(Math.log10(n)) + 1 - cifras));
};
var CIFRAS = {
	hectareas: truncarA(HA_TOTAL, 1e4),
	grano: truncarA(GRANO_T, 1e4),
	carbono: redondearA(CO2_ESTABLE, 100),
	suelo: truncarA(ANALISIS_SUELO, 100),
	historia: truncarA(HISTORIA.hectareas, 1e5),
	granoRango: GRANO_RANGO_T.map((t) => significativas(t)),
	co2Fijado: redondearA(CO2_FIJADO, 1e3),
	co2Suelo: redondearA(CO2_SUELO, 100)
};
/** Formateador de números enteros por locale ('es-AR', 'en-US', 'pt-BR'). */
var formateador = (locale) => {
	const nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
	return (n) => nf.format(n);
};
/** Porcentaje entero por locale: 0,15 → "15 %" (es) / "15%" (en, pt). */
var formateadorPct = (locale) => {
	const nf = new Intl.NumberFormat(locale, {
		style: "percent",
		maximumFractionDigits: 0
	});
	return (n) => nf.format(n);
};
/**
* Filas de las tablas (la última es el total), ya formateadas. Una celda
* puede ser `{ v, parte }`: el texto y qué parte del total es (0 a 1), que
* la tabla dibuja como una barra.
* @param {(n: number) => string} fmt
* @param {(n: number) => string} pct
* @param {Record<string, string>} nombres nombre de cada cultivo por id (y `otros`)
* @param {string} total
*/
var filasImpacto = (fmt, pct, nombres, total) => ({
	hectareas: [
		...CULTIVOS_IMPACTO.map((c) => [
			nombres[c.id],
			{
				v: fmt(c.hectareas),
				parte: c.hectareas / HA_TOTAL
			},
			pct(c.hectareas / HA_TOTAL),
			fmt(c.rindeKgHa)
		]),
		[
			nombres.otros,
			{
				v: fmt(HA_OTROS_CULTIVOS),
				parte: HA_OTROS_CULTIVOS / HA_TOTAL
			},
			pct(HA_OTROS_CULTIVOS / HA_TOTAL),
			"—"
		],
		[
			total,
			fmt(HA_TOTAL),
			"",
			""
		]
	],
	grano: [...CULTIVOS_IMPACTO.map((c) => [
		nombres[c.id],
		fmt(redondearPar(c.rindeKgHa * PORCENTAJE_BRECHAS)),
		{
			v: `${fmt(granoExtraT(c))} t`,
			parte: granoExtraT(c) / GRANO_T
		}
	]), [
		total,
		"",
		`${fmt(GRANO_T)} t`
	]],
	carbono: [...CULTIVOS_IMPACTO.map((c) => {
		const t = granoExtraT(c);
		return [
			nombres[c.id],
			fmt(t * c.co2.fijado),
			fmt(t * c.co2.suelo),
			{
				v: fmt(t * c.co2.estable),
				parte: t * c.co2.estable / CO2_ESTABLE
			}
		];
	}), [
		total,
		`~${fmt(CIFRAS.co2Fijado)}`,
		`~${fmt(CIFRAS.co2Suelo)}`,
		fmt(CO2_ESTABLE)
	]],
	suelo: [
		...CULTIVOS_IMPACTO.map((c) => [
			nombres[c.id],
			{
				v: fmt(c.analisis),
				parte: c.analisis / ANALISIS_SUELO
			},
			pct(c.analisis / ANALISIS_SUELO)
		]),
		[
			nombres.otros,
			{
				v: fmt(153),
				parte: 153 / ANALISIS_SUELO
			},
			pct(153 / ANALISIS_SUELO)
		],
		[
			total,
			fmt(ANALISIS_SUELO),
			""
		]
	]
});
//#endregion
//#region src/components/ImpactSection.jsx
var FUERA_MS = 4e3;
var NUM_LOCALE = {
	es: "es-AR",
	en: "en-US",
	pt: "pt-BR"
};
var INDICADORES = [
	{
		id: "hectareas",
		prefijo: "+",
		unidad: "ha",
		tabla: true
	},
	{
		id: "grano",
		prefijo: "+",
		unidad: "t",
		tabla: true
	},
	{
		id: "carbono",
		prefijo: "~",
		unidad: "t",
		tabla: true
	},
	{
		id: "suelo",
		prefijo: "+",
		unidad: "",
		tabla: true
	}
];
var TABLAS = INDICADORES.filter((i) => i.tabla).map((i) => i.id);
var conSeparadores = (cifra) => String(cifra).split(/([.,])/).map((parte, i) => i % 2 ? /* @__PURE__ */ jsx("span", {
	className: "rp-impact__sep",
	children: parte
}, i) : parte);
var Tabla = ({ columnas, filas }) => /* @__PURE__ */ jsx("div", {
	className: "rp-impact__tabla",
	children: /* @__PURE__ */ jsxs("table", { children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: columnas.map((c) => /* @__PURE__ */ jsx("th", {
		scope: "col",
		children: c
	}, c)) }) }), /* @__PURE__ */ jsx("tbody", { children: filas.map((f, j) => /* @__PURE__ */ jsxs("tr", {
		className: j === filas.length - 1 ? "rp-impact__total" : void 0,
		children: [/* @__PURE__ */ jsx("th", {
			scope: "row",
			children: f[0]
		}), f.slice(1).map((v, k) => v && typeof v === "object" ? /* @__PURE__ */ jsxs("td", {
			className: "rp-impact__con-barra",
			children: [/* @__PURE__ */ jsx("span", {
				className: "rp-impact__barra",
				style: { "--parte": v.parte },
				"aria-hidden": "true"
			}), /* @__PURE__ */ jsx("span", {
				className: "rp-impact__valor",
				children: v.v
			})]
		}, k) : /* @__PURE__ */ jsx("td", { children: v }, k))]
	}, f[0])) })] })
});
var ImpactSection = () => {
	const { locale, dict } = useI18n();
	const t = dict.impacto;
	const { d, filas, valores } = useMemo(() => {
		const numLocale = NUM_LOCALE[locale] || "es-AR";
		const fmt = formateador(numLocale);
		const pct = formateadorPct(numLocale);
		return {
			d: {
				campana: IMPACTO_CAMPANA,
				historia: fmt(CIFRAS.historia),
				campanas: HISTORIA.campanas,
				desde: HISTORIA.desde,
				hasta: HISTORIA.hasta
			},
			filas: filasImpacto(fmt, pct, t.cultivos, t.total),
			valores: Object.fromEntries(INDICADORES.map((i) => [i.id, `${i.prefijo}${fmt(CIFRAS[i.id])}`]))
		};
	}, [locale, t]);
	const [abierto, setAbierto] = useState(null);
	const [instant, setInstant] = useState(false);
	const ultimo = useRef(TABLAS[0]);
	const cajaRef = useRef(null);
	const botonesRef = useRef({});
	const [pista, setPista] = useState(false);
	const pistaTimer = useRef(0);
	const listaRef = useRef(null);
	const seccionRef = useRef(null);
	const cancelarPista = () => {
		window.clearTimeout(pistaTimer.current);
		setPista(false);
	};
	const ubicarFlecha = (id) => {
		const boton = botonesRef.current[id];
		const caja = cajaRef.current;
		if (!boton || !caja) return;
		const b = boton.getBoundingClientRect();
		const c = caja.getBoundingClientRect();
		caja.style.setProperty("--flecha-x", `${b.left + b.width / 2 - c.left}px`);
	};
	const alternar = (id) => {
		cancelarPista();
		if (abierto === id) {
			setAbierto(null);
			return;
		}
		setInstant(abierto === null);
		setAbierto(id);
	};
	useLayoutEffect(() => {
		if (!abierto) return;
		ultimo.current = abierto;
		ubicarFlecha(abierto);
		if (instant) {
			cajaRef.current?.offsetWidth;
			setInstant(false);
		}
	}, [abierto, instant]);
	useEffect(() => {
		const seccion = seccionRef.current;
		const lista = listaRef.current;
		const interior = cajaRef.current?.firstElementChild;
		if (!seccion || !lista || !interior) return void 0;
		const medir = () => {
			const estilo = getComputedStyle(seccion);
			const px = (v) => parseFloat(v) || 0;
			const alto = px(estilo.paddingTop) + px(estilo.paddingBottom) + lista.offsetHeight + interior.scrollHeight;
			seccion.style.setProperty("--alto-impacto", `${Math.ceil(alto)}px`);
		};
		medir();
		document.fonts?.ready.then(medir);
		window.addEventListener("resize", medir, { passive: true });
		return () => window.removeEventListener("resize", medir);
	}, [locale]);
	useEffect(() => {
		if (!abierto) return void 0;
		const onResize = () => ubicarFlecha(abierto);
		const onKey = (e) => {
			if (e.key !== "Escape") return;
			const origen = botonesRef.current[abierto];
			setAbierto(null);
			origen?.focus();
		};
		window.addEventListener("resize", onResize, { passive: true });
		document.addEventListener("keydown", onKey);
		return () => {
			window.removeEventListener("resize", onResize);
			document.removeEventListener("keydown", onKey);
		};
	}, [abierto]);
	const [quieto, setQuieto] = useState(false);
	const ancla = useRef(null);
	useEffect(() => {
		const seccion = seccionRef.current;
		if (!abierto || !seccion || !("IntersectionObserver" in window)) return void 0;
		let timer = 0;
		const cerrarFuera = () => {
			window.clearTimeout(timer);
			let siguiente = null;
			for (let el = seccion; el && !siguiente; el = el.parentElement) siguiente = el.nextElementSibling;
			ancla.current = seccion.getBoundingClientRect().bottom < 0 && siguiente ? {
				el: siguiente,
				top: siguiente.getBoundingClientRect().top
			} : null;
			if (ancla.current) window.dispatchEvent(new Event("rp:scroll-propio"));
			setQuieto(true);
			setAbierto(null);
		};
		const fuera = new IntersectionObserver(([e]) => {
			window.clearTimeout(timer);
			if (!e.isIntersecting) timer = window.setTimeout(cerrarFuera, FUERA_MS);
		});
		const lejos = new IntersectionObserver(([e]) => {
			if (!e.isIntersecting) cerrarFuera();
		}, { rootMargin: "100% 0px" });
		fuera.observe(seccion);
		lejos.observe(seccion);
		return () => {
			window.clearTimeout(timer);
			fuera.disconnect();
			lejos.disconnect();
		};
	}, [abierto]);
	useEffect(() => {
		if (!quieto) return void 0;
		const raf = window.requestAnimationFrame(() => {
			const a = ancla.current;
			ancla.current = null;
			if (a) {
				const corrida = a.el.getBoundingClientRect().top - a.top;
				if (Math.abs(corrida) >= 1) {
					window.dispatchEvent(new Event("rp:scroll-propio"));
					window.scrollBy({
						top: corrida,
						behavior: "instant"
					});
				}
			}
			setQuieto(false);
		});
		return () => window.cancelAnimationFrame(raf);
	}, [quieto]);
	useEffect(() => {
		const lista = listaRef.current;
		if (!lista || !("IntersectionObserver" in window)) return void 0;
		const io = new IntersectionObserver((entradas) => {
			if (!entradas.some((e) => e.isIntersecting)) return;
			io.disconnect();
			setPista(true);
			pistaTimer.current = window.setTimeout(() => setPista(false), 4e3);
		}, { threshold: .6 });
		io.observe(lista);
		return () => {
			io.disconnect();
			window.clearTimeout(pistaTimer.current);
		};
	}, []);
	const cerrarPanel = () => {
		const origen = botonesRef.current[abierto];
		setAbierto(null);
		origen?.focus();
	};
	const visible = abierto ?? ultimo.current;
	const posicion = (id) => {
		const i = TABLAS.indexOf(id);
		const v = TABLAS.indexOf(visible);
		return i < v ? "antes" : i > v ? "despues" : "activo";
	};
	return /* @__PURE__ */ jsxs("section", {
		ref: seccionRef,
		className: `rp-impacto${abierto ? " is-tabla" : ""}${quieto ? " is-quieto" : ""}`,
		id: "impacto",
		"data-fondo-oscuro": true,
		children: [
			/* @__PURE__ */ jsx(Reveal, {
				className: "rp-impact__head",
				children: /* @__PURE__ */ jsx("div", {
					className: "rp-impact__pliegue",
					children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
						className: "rp-impact__title",
						children: t.title
					}), /* @__PURE__ */ jsx("p", {
						className: "rp-impact__subtitle",
						children: t.subtitle(d)
					})] })
				})
			}),
			/* @__PURE__ */ jsxs(Reveal, {
				delay: 1,
				className: "rp-impact__box",
				children: [/* @__PURE__ */ jsx("ul", {
					className: "rp-impact__inds",
					ref: listaRef,
					children: INDICADORES.map((ind) => {
						const contenido = /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("strong", { children: [conSeparadores(valores[ind.id]), ind.unidad && /* @__PURE__ */ jsx("small", { children: ind.unidad })] }), /* @__PURE__ */ jsx("span", { children: t.indicadores[ind.id](d) })] });
						return /* @__PURE__ */ jsx("li", {
							className: `rp-impact__cell${ind.tabla ? " rp-impact__cell--tabla" : ""}`,
							children: ind.tabla ? /* @__PURE__ */ jsxs("button", {
								type: "button",
								ref: (el) => {
									botonesRef.current[ind.id] = el;
								},
								className: `rp-impact__ind rp-impact__ind--boton rp-impact__ind--${ind.id}${abierto === ind.id ? " is-active" : ""}`,
								"aria-expanded": abierto === ind.id,
								"aria-controls": `rp-impact-panel-${ind.id}`,
								onClick: () => alternar(ind.id),
								children: [contenido, /* @__PURE__ */ jsx(LuChevronDown, {
									className: "rp-impact__caret",
									"aria-hidden": "true"
								})]
							}) : /* @__PURE__ */ jsx("div", {
								className: "rp-impact__ind",
								children: contenido
							})
						}, ind.id);
					})
				}), /* @__PURE__ */ jsx("p", {
					className: `rp-impact__pista${pista ? " is-visible" : ""}`,
					"aria-hidden": "true",
					children: t.pista
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				ref: cajaRef,
				className: `rp-impact__panel${abierto ? " is-open" : ""}${instant ? " is-instant" : ""}`,
				"data-tono": visible,
				children: /* @__PURE__ */ jsxs("div", {
					className: "rp-impact__panel-inner",
					children: [/* @__PURE__ */ jsx("span", {
						className: "rp-impact__flecha",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsx("div", {
						className: "rp-impact__items",
						children: TABLAS.map((id) => {
							const tabla = t.tablas[id];
							return /* @__PURE__ */ jsxs("div", {
								id: `rp-impact-panel-${id}`,
								className: `rp-impact__item rp-impact__item--${id}`,
								role: "region",
								"aria-label": tabla.titulo(d),
								"data-pos": posicion(id),
								inert: abierto !== id,
								children: [/* @__PURE__ */ jsxs("div", {
									className: "rp-impact__item-head",
									children: [/* @__PURE__ */ jsx("h3", { children: tabla.titulo(d) }), /* @__PURE__ */ jsx("button", {
										type: "button",
										className: "rp-impact__cerrar",
										"aria-label": t.cerrar,
										onClick: cerrarPanel,
										children: /* @__PURE__ */ jsx(LuX, { "aria-hidden": "true" })
									})]
								}), /* @__PURE__ */ jsx(Tabla, {
									columnas: tabla.columnas,
									filas: filas[id]
								})]
							}, id);
						})
					})]
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "rp-impact__pie",
				inert: !!abierto,
				children: /* @__PURE__ */ jsx("p", {
					className: "rp-impact__pie-linea",
					children: t.pie.linea(d)
				})
			})
		]
	});
};
var ImpactSection_default = conIdioma(ImpactSection);
//#endregion
//#region src/components/Functionalities.jsx
var d = (s) => ({ "--d": `${s}s` });
var ChartRespuestaDosis = () => {
	const t = useI18n().dict.fx.charts;
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 200 130",
		fill: "none",
		className: "rp-fx__chart",
		children: [
			/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", {
				id: "fxDoseFill",
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ jsx("stop", {
					className: "fx-stop-1",
					offset: "0%",
					stopOpacity: "0.28"
				}), /* @__PURE__ */ jsx("stop", {
					className: "fx-stop-1",
					offset: "100%",
					stopOpacity: "0.04"
				})]
			}) }),
			/* @__PURE__ */ jsx("path", {
				className: "fx-a-aparece",
				style: d(1.1),
				d: "M20 96 C 60 52, 104 36, 150 33 C 162 32.5, 176 33.5, 186 35 L186 96 Z",
				fill: "url(#fxDoseFill)"
			}),
			/* @__PURE__ */ jsx("line", {
				className: "fx-grid fx-a-aparece",
				x1: "20",
				y1: "96",
				x2: "186",
				y2: "96",
				strokeWidth: "1",
				strokeDasharray: "4 3"
			}),
			/* @__PURE__ */ jsx("path", {
				className: "fx-s1 fx-a-trazo",
				style: d(.2),
				pathLength: "1",
				d: "M20 96 C 60 52, 104 36, 150 33 C 162 32.5, 176 33.5, 186 35",
				strokeWidth: "2.5",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ jsx("line", {
				className: "fx-s2 fx-a-baja",
				style: d(1.4),
				x1: "118",
				y1: "37.5",
				x2: "118",
				y2: "96",
				strokeWidth: "1.5",
				strokeDasharray: "3 3"
			}),
			/* @__PURE__ */ jsx("circle", {
				className: "fx-dot fx-s2 fx-a-punto",
				style: d(1.3),
				cx: "118",
				cy: "37.5",
				r: "3.5",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ jsx("text", {
				className: "fx-caption fx-a-aparece",
				style: d(.4),
				x: "100",
				y: "125",
				textAnchor: "middle",
				children: t.doseCaption
			})
		]
	});
};
var ChartCuatroRindes = () => {
	const t = useI18n().dict.fx.charts;
	const rows = [
		{
			w: 112,
			o: .3
		},
		{
			w: 92,
			o: .55
		},
		{
			w: 76,
			o: 1
		},
		{
			w: 58,
			o: .55,
			neutral: true
		}
	].map((r, i) => ({
		...r,
		label: t.fourYields[i]
	}));
	const x0 = 67;
	const cosechado = x0 + rows[2].w;
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 200 130",
		fill: "none",
		className: "rp-fx__chart",
		children: [
			rows.map((r, i) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("text", {
				className: "fx-label fx-a-aparece",
				style: d(.1 + i * .15),
				x: 59,
				y: 20 + i * 25,
				textAnchor: "end",
				children: r.label
			}), /* @__PURE__ */ jsx("rect", {
				className: `${r.neutral ? "fx-f-neutral" : "fx-f1"} fx-a-crece-x`,
				style: d(.2 + i * .15),
				x: x0,
				y: 8 + i * 25,
				width: r.w,
				height: "16",
				rx: "3",
				opacity: r.o
			})] }, r.w)),
			/* @__PURE__ */ jsx("g", {
				className: "fx-a-aparece",
				style: d(1.3),
				children: /* @__PURE__ */ jsx("rect", {
					className: "fx-band-risk fx-band-risk--strong",
					x: cosechado,
					y: "8",
					width: x0 + rows[0].w - cosechado,
					height: "16",
					rx: "3"
				})
			}),
			/* @__PURE__ */ jsx("line", {
				className: "fx-s2 fx-a-baja",
				style: d(1.1),
				x1: cosechado,
				y1: "4",
				x2: cosechado,
				y2: "74",
				strokeWidth: "1.5",
				strokeDasharray: "3 3"
			}),
			/* @__PURE__ */ jsx("text", {
				className: "fx-caption fx-a-aparece",
				style: d(.4),
				x: "100",
				y: "125",
				textAnchor: "middle",
				children: t.gapCaption
			})
		]
	});
};
var ChartAreaForecast = () => {
	const t = useI18n().dict.fx.charts;
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 200 130",
		fill: "none",
		className: "rp-fx__chart",
		children: [
			/* @__PURE__ */ jsxs("defs", { children: [/* @__PURE__ */ jsxs("linearGradient", {
				id: "fxPastFill",
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ jsx("stop", {
					className: "fx-stop-1",
					offset: "0%",
					stopOpacity: "0.3"
				}), /* @__PURE__ */ jsx("stop", {
					className: "fx-stop-1",
					offset: "100%",
					stopOpacity: "0"
				})]
			}), /* @__PURE__ */ jsxs("linearGradient", {
				id: "fxFutureFill",
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ jsx("stop", {
					className: "fx-stop-2",
					offset: "0%",
					stopOpacity: "0.15"
				}), /* @__PURE__ */ jsx("stop", {
					className: "fx-stop-2",
					offset: "100%",
					stopOpacity: "0"
				})]
			})] }),
			/* @__PURE__ */ jsx("path", {
				className: "fx-s1 fx-a-trazo",
				style: d(.2),
				pathLength: "1",
				d: "M12 80 L40 60 L68 65 L96 45",
				strokeWidth: "2.5",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ jsx("path", {
				className: "fx-a-aparece",
				style: d(.8),
				d: "M12 80 L40 60 L68 65 L96 45 V100 H12 Z",
				fill: "url(#fxPastFill)"
			}),
			/* @__PURE__ */ jsx("line", {
				className: "fx-grid fx-a-baja",
				style: d(.9),
				x1: "96",
				y1: "20",
				x2: "96",
				y2: "100",
				strokeWidth: "1",
				strokeDasharray: "4 3"
			}),
			/* @__PURE__ */ jsx("path", {
				className: "fx-s2 fx-a-aparece fx-a-lento",
				style: d(1.1),
				d: "M96 45 L124 35 L152 50 L180 28",
				strokeWidth: "2.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeDasharray: "6 4"
			}),
			/* @__PURE__ */ jsx("path", {
				className: "fx-a-aparece",
				style: d(1.6),
				d: "M96 45 L124 35 L152 50 L180 28 V100 H96 Z",
				fill: "url(#fxFutureFill)"
			}),
			/* @__PURE__ */ jsx("text", {
				className: "fx-label fx-a-aparece",
				style: d(.9),
				x: "100",
				y: "14",
				children: t.today
			}),
			/* @__PURE__ */ jsx("text", {
				className: "fx-caption fx-a-aparece",
				style: d(.4),
				x: "100",
				y: "125",
				textAnchor: "middle",
				children: t.forecastCaption
			})
		]
	});
};
var ChartResiduoHerbicida = () => {
	const t = useI18n().dict.fx.charts;
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 200 130",
		fill: "none",
		className: "rp-fx__chart",
		children: [
			/* @__PURE__ */ jsx("g", {
				className: "fx-a-aparece",
				style: d(.1),
				children: /* @__PURE__ */ jsx("rect", {
					className: "fx-band-risk",
					x: "16",
					y: "16",
					width: "62",
					height: "86"
				})
			}),
			/* @__PURE__ */ jsx("g", {
				className: "fx-a-aparece",
				style: d(.3),
				children: /* @__PURE__ */ jsx("rect", {
					className: "fx-band-warn",
					x: "78",
					y: "16",
					width: "46",
					height: "86"
				})
			}),
			/* @__PURE__ */ jsx("g", {
				className: "fx-a-aparece",
				style: d(.5),
				children: /* @__PURE__ */ jsx("rect", {
					className: "fx-band-safe",
					x: "124",
					y: "16",
					width: "62",
					height: "86"
				})
			}),
			/* @__PURE__ */ jsx("line", {
				className: "fx-grid fx-a-aparece",
				style: d(.2),
				x1: "16",
				y1: "58",
				x2: "186",
				y2: "58",
				strokeWidth: "1",
				strokeDasharray: "4 3"
			}),
			/* @__PURE__ */ jsx("line", {
				className: "fx-grid",
				x1: "16",
				y1: "102",
				x2: "186",
				y2: "102",
				strokeWidth: "0.8"
			}),
			/* @__PURE__ */ jsx("path", {
				className: "fx-s1 fx-a-trazo",
				style: d(.4),
				pathLength: "1",
				d: "M20 24 C 44 28, 62 40, 82 58 C 102 76, 130 90, 182 96",
				strokeWidth: "2.5",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ jsx("line", {
				className: "fx-s2 fx-a-baja",
				style: d(1.6),
				x1: "138",
				y1: "24",
				x2: "138",
				y2: "102",
				strokeWidth: "1.5",
				strokeDasharray: "3 3"
			}),
			/* @__PURE__ */ jsx("circle", {
				className: "fx-dot fx-s2 fx-a-punto",
				style: d(1.5),
				cx: "138",
				cy: "90",
				r: "3.5",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ jsx("text", {
				className: "fx-caption fx-a-aparece",
				style: d(.4),
				x: "100",
				y: "125",
				textAnchor: "middle",
				children: t.residueCaption
			})
		]
	});
};
var ChartPotencialAmbientes = () => {
	const t = useI18n().dict.fx.charts;
	const zones = [
		{
			base: 44,
			pot: 74
		},
		{
			base: 38,
			pot: 58
		},
		{
			base: 28,
			pot: 40
		}
	];
	const floor = 100;
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 200 130",
		fill: "none",
		className: "rp-fx__chart",
		children: [
			/* @__PURE__ */ jsx("line", {
				className: "fx-grid",
				x1: "16",
				y1: floor,
				x2: "186",
				y2: floor,
				strokeWidth: "0.8"
			}),
			zones.map((z, i) => {
				const x = 26 + i * 56;
				return /* @__PURE__ */ jsxs("g", { children: [
					/* @__PURE__ */ jsx("rect", {
						className: "fx-f-neutral fx-a-crece-y",
						style: d(.2 + i * .2),
						x,
						y: floor - z.base,
						width: "18",
						height: z.base,
						rx: "3",
						opacity: "0.55"
					}),
					/* @__PURE__ */ jsx("rect", {
						className: "fx-f1 fx-a-crece-y",
						style: d(.35 + i * .2),
						x: x + 22,
						y: floor - z.pot,
						width: "18",
						height: z.pot,
						rx: "3"
					}),
					/* @__PURE__ */ jsx("text", {
						className: "fx-label fx-a-aparece",
						style: d(.1 + i * .2),
						x: x + 20,
						y: 111,
						textAnchor: "middle",
						children: t.zones[i]
					})
				] }, x);
			}),
			/* @__PURE__ */ jsx("text", {
				className: "fx-caption fx-a-aparece",
				style: d(.4),
				x: "100",
				y: "125",
				textAnchor: "middle",
				children: t.potentialCaption
			})
		]
	});
};
var FUNCTIONALITIES = [
	{
		id: "planificar",
		Icon: LuTarget,
		Chart: ChartPotencialAmbientes,
		palette: "blue"
	},
	{
		id: "preparar",
		Icon: LuFlaskConical,
		Chart: ChartResiduoHerbicida,
		palette: "green"
	},
	{
		id: "fertilizar",
		Icon: LuSprout,
		Chart: ChartRespuestaDosis,
		palette: "amber"
	},
	{
		id: "acompanar",
		Icon: LuCloudSun,
		Chart: ChartAreaForecast,
		palette: "teal"
	},
	{
		id: "cerrar",
		Icon: LuLayoutDashboard,
		Chart: ChartCuatroRindes,
		palette: "blue"
	}
];
var COUNT = FUNCTIONALITIES.length;
var AUTO_MS = 3e4;
var num = (i) => String(i + 1).padStart(2, "0");
var FunctionalityPanel = ({ item, index, activo }) => {
	const { Chart, palette } = item;
	const { dict } = useI18n();
	const text = dict.fx.panels[item.id];
	const ventanas = dict.ui.momentos;
	return /* @__PURE__ */ jsxs("div", {
		id: `rp-fx-panel-${item.id}`,
		role: "tabpanel",
		"aria-labelledby": `rp-fx-tab-${item.id}`,
		className: `rp-fx__panel rp-fx__panel--${palette}${activo ? " is-active" : ""}`,
		inert: !activo,
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "rp-fx__moment",
				children: [/* @__PURE__ */ jsx("span", {
					className: "rp-fx__moment-num",
					children: num(index)
				}), text.tag]
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "rp-fx__name",
				children: text.name
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "rp-fx__body",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "rp-fx__desc",
						children: text.description
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "rp-fx__bullets",
						children: text.bullets.map((b) => /* @__PURE__ */ jsx("li", { children: b }, b))
					}),
					/* @__PURE__ */ jsx("div", {
						className: "rp-fx__visual",
						children: /* @__PURE__ */ jsx(Ventana, {
							titulo: ventanas[item.id],
							legible: true,
							className: "rp-fx__ventana",
							children: /* @__PURE__ */ jsx(Chart, {})
						})
					})
				]
			})
		]
	});
};
var Functionalities = () => {
	const t = useI18n().dict.fx;
	const [headRef, headVisible] = useIntersectionObserver({
		threshold: .2,
		triggerOnce: true
	});
	const tabsRef = useRef([]);
	const [active, setActive] = useState(0);
	const [auto, setAuto] = useState(true);
	const [enVista, setEnVista] = useState(false);
	const [visto, setVisto] = useState(false);
	const cajaRef = useRef(null);
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
	}, []);
	useEffect(() => {
		const caja = cajaRef.current;
		if (!caja || !("IntersectionObserver" in window)) return void 0;
		const io = new IntersectionObserver(([e]) => {
			setEnVista(e.isIntersecting);
			if (e.isIntersecting) setVisto(true);
		}, { threshold: .35 });
		io.observe(caja);
		return () => io.disconnect();
	}, []);
	const elegir = (i, foco = false) => {
		setActive(i);
		if (foco) tabsRef.current[i]?.focus();
	};
	const onKeyDown = (e) => {
		const paso = {
			ArrowDown: 1,
			ArrowRight: 1,
			ArrowUp: -1,
			ArrowLeft: -1
		}[e.key];
		let i = null;
		if (paso) i = (active + paso + COUNT) % COUNT;
		else if (e.key === "Home") i = 0;
		else if (e.key === "End") i = COUNT - 1;
		if (i === null) return;
		e.preventDefault();
		elegir(i, true);
	};
	const carruselRef = useRef(null);
	const quieto = useRef(0);
	const paso = () => {
		const [p0, p1] = carruselRef.current?.children ?? [];
		return p0 && p1 ? p1.offsetLeft - p0.offsetLeft : 0;
	};
	const tocando = useRef(false);
	const onScrollCarrusel = () => {
		window.clearTimeout(quieto.current);
		quieto.current = window.setTimeout(() => {
			if (tocando.current) return;
			const pasoX = paso();
			if (!pasoX) return;
			const i = Math.min(COUNT - 1, Math.round(carruselRef.current.scrollLeft / pasoX));
			if (i !== active) elegir(i);
		}, 120);
	};
	useEffect(() => () => window.clearTimeout(quieto.current), []);
	const carruselListo = useRef(false);
	useEffect(() => {
		const c = carruselRef.current;
		if (!c || c.scrollWidth <= c.clientWidth) return;
		const left = active * paso();
		if (Math.abs(c.scrollLeft - left) > 2) c.scrollTo({
			left,
			behavior: carruselListo.current ? "smooth" : "instant"
		});
		carruselListo.current = true;
	}, [active]);
	return /* @__PURE__ */ jsxs("section", {
		id: "funcionalidades",
		className: `rp-fx-section rp-fx-section--${FUNCTIONALITIES[active].palette}`,
		children: [/* @__PURE__ */ jsxs("div", {
			ref: headRef,
			className: `rp-fx__head ${headVisible ? "is-visible" : ""}`,
			children: [/* @__PURE__ */ jsx("h2", {
				className: "rp-fx__title",
				children: t.title
			}), /* @__PURE__ */ jsx("p", {
				className: "rp-fx__subtitle",
				children: t.subtitle
			})]
		}), /* @__PURE__ */ jsxs("div", {
			ref: cajaRef,
			className: `rp-fx${visto ? " is-visto" : ""}${auto ? " is-auto" : ""}${auto && enVista ? " is-corriendo" : ""}`,
			style: { "--fx-auto": `${AUTO_MS}ms` },
			children: [/* @__PURE__ */ jsx("div", {
				className: "rp-fx__tabs",
				role: "tablist",
				"aria-label": t.momentos,
				"aria-orientation": "horizontal",
				children: FUNCTIONALITIES.map((it, i) => {
					const text = t.panels[it.id];
					const activo = i === active;
					return /* @__PURE__ */ jsxs("button", {
						ref: (el) => {
							tabsRef.current[i] = el;
						},
						id: `rp-fx-tab-${it.id}`,
						type: "button",
						role: "tab",
						"aria-selected": activo,
						"aria-controls": `rp-fx-panel-${it.id}`,
						tabIndex: activo ? 0 : -1,
						className: `rp-fx__tab rp-fx__panel--${it.palette}${activo ? " is-active" : ""}`,
						onClick: () => elegir(i),
						onKeyDown,
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "rp-fx__tab-num",
								children: num(i)
							}),
							/* @__PURE__ */ jsx("span", {
								className: "rp-fx__tab-tag",
								children: text.tag
							}),
							activo && auto && /* @__PURE__ */ jsx("span", {
								className: "rp-fx__tab-barra",
								"aria-hidden": "true",
								onAnimationEnd: () => setActive((a) => (a + 1) % COUNT)
							}, active)
						]
					}, it.id);
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "rp-fx__escenario",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "rp-fx__lado rp-fx__lado--ant",
						"aria-label": `${t.anterior}: ${t.panels[FUNCTIONALITIES[(active - 1 + COUNT) % COUNT].id].tag}`,
						onClick: () => elegir((active - 1 + COUNT) % COUNT),
						children: /* @__PURE__ */ jsx(FaChevronLeft, { "aria-hidden": "true" })
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "rp-fx__lado rp-fx__lado--sig",
						"aria-label": `${active === COUNT - 1 ? t.volverInicio : t.siguiente}: ${t.panels[FUNCTIONALITIES[(active + 1) % COUNT].id].tag}`,
						onClick: () => elegir((active + 1) % COUNT),
						children: /* @__PURE__ */ jsx(FaChevronRight, { "aria-hidden": "true" })
					}),
					/* @__PURE__ */ jsx("div", {
						className: "rp-fx__panels",
						ref: carruselRef,
						onScroll: onScrollCarrusel,
						onTouchStart: () => {
							tocando.current = true;
						},
						onTouchEnd: () => {
							tocando.current = false;
							onScrollCarrusel();
						},
						onTouchCancel: () => {
							tocando.current = false;
							onScrollCarrusel();
						},
						children: FUNCTIONALITIES.map((it, i) => /* @__PURE__ */ jsx(FunctionalityPanel, {
							item: it,
							index: i,
							activo: i === active
						}, it.id))
					})
				]
			})]
		})]
	});
};
var Functionalities_default = conIdioma(Functionalities);
//#endregion
//#region src/components/Destacados.jsx
var PAGINAS = {
	ia: IA_PATH,
	herramientas: HERRAMIENTAS_PATH,
	guia: GUIA_PATH,
	novedades: NOVEDADES_PATH
};
var VISUALES = { chat: () => /* @__PURE__ */ jsx(ChatIa, {}) };
var hrefDe = (item, locale) => item.pagina ? PAGINAS[item.pagina][locale] : item.href;
var DestacadosSection = () => {
	const { locale, dict } = useI18n();
	const t = dict.destacados;
	if (!t.items.length) return null;
	const [principal, ...resto] = t.items;
	const Visual = VISUALES[principal.visual];
	return /* @__PURE__ */ jsxs("section", {
		className: "rp-destacados",
		id: "destacados",
		"aria-label": t.titulo,
		children: [/* @__PURE__ */ jsxs("article", {
			className: "rp-destacado rp-destacado--principal rp-reveal",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "rp-destacado__texto",
				children: [
					principal.kicker && /* @__PURE__ */ jsx("p", {
						className: "rp-destacado__kicker",
						children: principal.kicker
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "rp-destacado__titulo",
						children: principal.titulo
					}),
					/* @__PURE__ */ jsx("p", {
						className: "rp-destacado__bajada",
						children: principal.texto
					}),
					principal.puntos && /* @__PURE__ */ jsx("ul", {
						className: "rp-destacado__puntos",
						children: principal.puntos.map((p) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx(PiCheckBold, { "aria-hidden": "true" }), p] }, p))
					}),
					/* @__PURE__ */ jsxs("a", {
						className: "rp-boton rp-boton--primario",
						href: hrefDe(principal, locale),
						children: [principal.cta, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
					})
				]
			}), Visual && /* @__PURE__ */ jsx("div", {
				className: "rp-destacado__visual",
				children: /* @__PURE__ */ jsx(Visual, {})
			})]
		}), resto.length > 0 && /* @__PURE__ */ jsx("div", {
			className: "rp-destacados__resto",
			children: resto.map((item) => /* @__PURE__ */ jsxs("a", {
				className: "rp-destacado rp-destacado--chico rp-reveal",
				href: hrefDe(item, locale),
				children: [
					item.kicker && /* @__PURE__ */ jsx("p", {
						className: "rp-destacado__kicker",
						children: item.kicker
					}),
					/* @__PURE__ */ jsx("h3", {
						className: "rp-destacado__titulo",
						children: item.titulo
					}),
					/* @__PURE__ */ jsx("p", {
						className: "rp-destacado__bajada",
						children: item.texto
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "rp-destacado__mas",
						children: [item.cta, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
					})
				]
			}, item.id))
		})]
	});
};
var Destacados = conIdioma(DestacadosSection);
//#endregion
//#region src/components/Mosaico.jsx
var COLUMNAS = [
	[{
		id: "agua",
		grupo: "clima-agua",
		tono: "azul",
		Pieza: AguaUtil
	}, {
		id: "mapa",
		grupo: "cultivo",
		tono: "amarillo",
		Pieza: MapaNdvi
	}],
	[{
		id: "whatsapp",
		grupo: "avisos",
		tono: "verde",
		Pieza: (p) => /* @__PURE__ */ jsx(AvisoWhatsApp, {
			...p,
			completo: true
		}),
		alta: true
	}, {
		id: "clima",
		grupo: "clima-agua",
		tono: "celeste",
		Pieza: Clima
	}],
	[{
		id: "alertas",
		grupo: "avisos",
		tono: "naranja",
		Pieza: (p) => /* @__PURE__ */ jsx(Alertas, {
			...p,
			cuantas: 2
		})
	}, {
		id: "fert",
		grupo: "nutricion-margen",
		tono: "tierra",
		Pieza: Fertilizacion,
		ancha: true
	}]
];
var MosaicoSection = () => {
	const { locale, dict } = useI18n();
	const t = dict.mosaico;
	return /* @__PURE__ */ jsxs("section", {
		className: "rp-mosaico",
		id: "herramientas",
		"aria-labelledby": "mosaico-titulo",
		children: [/* @__PURE__ */ jsxs("header", {
			className: "rp-mosaico__head rp-reveal",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "rp-mosaico__titulo",
					id: "mosaico-titulo",
					children: t.titulo
				}),
				/* @__PURE__ */ jsx("p", {
					className: "rp-mosaico__bajada",
					children: t.bajada
				}),
				/* @__PURE__ */ jsxs("a", {
					className: "rp-boton rp-boton--primario",
					href: HERRAMIENTAS_PATH[locale],
					children: [t.cta, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "rp-mosaico__grilla",
			children: COLUMNAS.map((columna, col) => /* @__PURE__ */ jsx("div", {
				className: "rp-mosaico__col",
				children: columna.map((tarjeta, fila) => {
					const { id, grupo, tono, alta, ancha } = tarjeta;
					const Pieza = tarjeta.Pieza;
					const c = t.tarjetas[id];
					const clases = [
						"rp-mosaico__tarjeta",
						`rp-mosaico__tarjeta--${tono}`,
						alta && "rp-mosaico__tarjeta--alta",
						ancha && "rp-mosaico__tarjeta--ancha",
						"rp-reveal",
						`rp-reveal--delay-${col + fila + 1}`
					].filter(Boolean).join(" ");
					return /* @__PURE__ */ jsxs("a", {
						href: `${HERRAMIENTAS_PATH[locale]}#${grupo}`,
						className: clases,
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "rp-mosaico__pieza",
								children: /* @__PURE__ */ jsx(Pieza, {})
							}),
							/* @__PURE__ */ jsx("p", {
								className: "rp-mosaico__rotulo",
								children: c.rotulo
							}),
							/* @__PURE__ */ jsx("p", {
								className: "rp-mosaico__texto",
								children: c.texto
							}),
							/* @__PURE__ */ jsx(PiArrowUpRight, {
								className: "rp-mosaico__flecha",
								"aria-hidden": "true"
							})
						]
					}, id);
				})
			}, columna[0].id))
		})]
	});
};
var Mosaico = conIdioma(MosaicoSection);
//#endregion
//#region src/views/HomeView.astro
createAstro("https://rindeplus.com");
var $$HomeView = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HomeView;
	const lang = idiomaDe(Astro.currentLocale);
	const { secciones } = DICTIONARIES[lang].header;
	const atajos = [
		"impacto",
		"funcionalidades",
		"herramientas",
		"beneficios",
		"instalar",
		"contacto"
	].map((id) => ({
		id,
		label: secciones[id]
	}));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="rp-home__hero" id="top"><div class="rp-home__bg" aria-hidden="true">${renderComponent($$result, "CampoHero", CampoHero, {})}</div>${renderComponent($$result, "Hero", Hero, { "lang": lang })}<div class="rp-home__hero-clientes">${renderComponent($$result, "Clientes", TrustedCompanies_default, {
		"client:visible": true,
		"lang": lang,
		"client:component-hydration": "visible",
		"client:component-path": "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/components/TrustedCompanies.jsx",
		"client:component-export": "default"
	})}</div></section><script>
    (function () {
      var hero = document.querySelector('.rp-home__hero');
      var fondo = hero && hero.querySelector('.rp-mosaic--hero');
      var lote = hero && hero.querySelector('.rp-lote__map');
      var visual = lote && lote.closest('.rp-home__hero-visual');
      if (!fondo || !visual) return;
      // El viewBox de LoteMap es la caja del potrero (con un margen) en las
      // coordenadas del fondo.
      var caja = lote.viewBox.baseVal;
      var alinear = function () {
        var x = 0;
        var y = 0;
        for (var el = visual; el && el !== hero; el = el.offsetParent) {
          x += el.offsetLeft;
          y += el.offsetTop;
        }
        var ancho = visual.offsetWidth;
        if (!ancho || !hero.offsetWidth) return;
        var escala = ancho / caja.width;
        fondo.setAttribute('viewBox', [
          caja.x - x / escala,
          caja.y - y / escala,
          hero.offsetWidth / escala,
          hero.offsetHeight / escala,
        ].join(' '));
      };
      alinear();
      if ('ResizeObserver' in window) {
        var observer = new ResizeObserver(alinear);
        observer.observe(hero);
        observer.observe(visual);
        var inner = visual.closest('.rp-home__hero-inner');
        if (inner) observer.observe(inner);
      }
    })();
  <\/script>${renderComponent($$result, "Destacados", Destacados, { "lang": lang })}${renderComponent($$result, "ImpactSection", ImpactSection_default, {
		"client:load": true,
		"lang": lang,
		"client:component-hydration": "load",
		"client:component-path": "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/components/ImpactSection.jsx",
		"client:component-export": "default"
	})}${renderComponent($$result, "Functionalities", Functionalities_default, {
		"client:load": true,
		"lang": lang,
		"client:component-hydration": "load",
		"client:component-path": "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/components/Functionalities.jsx",
		"client:component-export": "default"
	})}${renderComponent($$result, "Mosaico", Mosaico, { "lang": lang })}${renderComponent($$result, "Benefits", Benefits, {
		"client:visible": true,
		"lang": lang,
		"client:component-hydration": "visible",
		"client:component-path": "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/components/HomePage.jsx",
		"client:component-export": "Benefits"
	})}${renderComponent($$result, "InstallApp", InstallApp, { "lang": lang })}${renderComponent($$result, "CtaFinal", CtaFinal, { "lang": lang })}${renderComponent($$result, "SubNav", SubNav_default, {
		"client:idle": true,
		"lang": lang,
		"items": atajos,
		"client:component-hydration": "idle",
		"client:component-path": "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/components/SubNav.jsx",
		"client:component-export": "default"
	})}` })}<!-- Escenas del lote del hero (doc/ANIMACION_LOTE.md). -->${renderScript($$result, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/views/HomeView.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/views/HomeView.astro", void 0);
//#endregion
export { $$HomeView as t };
