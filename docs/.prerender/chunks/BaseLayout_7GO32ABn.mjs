import { Y as UnavailableAstroGlobal, Z as AstroError, a as renderComponent, c as renderSlot, d as renderTemplate, et as ASTRO_GENERATOR, h as createRenderInstruction, m as addAttribute, p as renderHead } from "./server_0Qv-zhm7.mjs";
import { t as createComponent } from "./compiler_Bk845S7G.mjs";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LuLogIn, LuShare } from "react-icons/lu";
import { PiArrowRight, PiArrowUpBold, PiBookOpenText, PiCalendarCheck, PiCaretDown, PiCaretRight, PiChartLineUp, PiCheck, PiCopy, PiDeviceMobile, PiEnvelopeSimple, PiGraduationCap, PiInstagramLogo, PiMapPin, PiMoon, PiSparkle, PiSquaresFour, PiStar, PiSun, PiUsersThree, PiWhatsappLogo } from "react-icons/pi";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region node_modules/.pnpm/astro@7.3.4_@emnapi+core@1._dd3aa0111818b8ac8930ad9c8d5090cc/node_modules/astro/dist/runtime/server/astro-global.js
function createError(name) {
	return new AstroError({
		...UnavailableAstroGlobal,
		message: UnavailableAstroGlobal.message(name)
	});
}
function createAstro(site) {
	return {
		get site() {
			console.warn(`Astro.site inside getStaticPaths is deprecated and will be removed in a future major version of Astro. Use import.meta.env.SITE instead`);
			return site ? new URL(site) : void 0;
		},
		get generator() {
			console.warn(`Astro.generator inside getStaticPaths is deprecated and will be removed in a future major version of Astro.`);
			return ASTRO_GENERATOR;
		},
		get callAction() {
			throw createError("callAction");
		},
		get clientAddress() {
			throw createError("clientAddress");
		},
		get cookies() {
			throw createError("cookies");
		},
		get csp() {
			throw createError("csp");
		},
		get currentLocale() {
			throw createError("currentLocale");
		},
		get getActionResult() {
			throw createError("getActionResult");
		},
		get isPrerendered() {
			throw createError("isPrerendered");
		},
		get locals() {
			throw createError("locals");
		},
		get originPathname() {
			throw createError("originPathname");
		},
		get params() {
			throw createError("params");
		},
		get preferredLocale() {
			throw createError("preferredLocale");
		},
		get preferredLocaleList() {
			throw createError("preferredLocaleList");
		},
		get props() {
			throw createError("props");
		},
		get redirect() {
			throw createError("redirect");
		},
		get request() {
			throw createError("request");
		},
		get response() {
			throw createError("response");
		},
		get rewrite() {
			throw createError("rewrite");
		},
		get routePattern() {
			throw createError("routePattern");
		},
		get self() {
			throw createError("self");
		},
		get slots() {
			throw createError("slots");
		},
		get url() {
			throw createError("url");
		},
		get session() {
			throw createError("session");
		},
		get cache() {
			throw createError("cache");
		},
		get logger() {
			throw createError("logger");
		}
	};
}
//#endregion
//#region node_modules/.pnpm/astro@7.3.4_@emnapi+core@1._dd3aa0111818b8ac8930ad9c8d5090cc/node_modules/astro/dist/runtime/server/render/script.js
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
//#endregion
//#region src/assets/rindeplus-logo-light.webp
var rindeplus_logo_light_default = new Proxy({
	"src": "/assets/rindeplus-logo-light.DxoEFCis.webp",
	"width": 344,
	"height": 121,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-logo-light.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-logo-light.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-logo-light.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/rindeplus-logo-dark.webp
var rindeplus_logo_dark_default = new Proxy({
	"src": "/assets/rindeplus-logo-dark.BIhjejGF.webp",
	"width": 344,
	"height": 121,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-logo-dark.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-logo-dark.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-logo-dark.webp");
	}
	return target[name];
} });
//#endregion
//#region src/data/links.js
var LOGIN_URL = "https://cloud.rindeplus.com/login";
var APP_URL = "https://cloud.rindeplus.com";
//#endregion
//#region src/data/social.js
var INSTAGRAM_URL = "https://www.instagram.com/rindeplus/";
var INSTAGRAM_HANDLE = "@rindeplus";
var EMAIL = "inforindeplus@gmail.com";
var ADDRESS = "Concejal Lorusso 762, Alta Gracia, Córdoba, Argentina";
var MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
var whatsappUrl = (message) => `https://wa.me/5493564593446?text=${encodeURIComponent(message)}`;
//#endregion
//#region src/data/imagen.js
var urlDe = (img) => typeof img === "string" ? img : img.src;
//#endregion
//#region src/hooks/useRpTheme.js
var STORAGE_KEY = "rp-theme";
function readDocumentTheme() {
	return document.documentElement.getAttribute("data-rp-theme") === "dark" ? "dark" : "light";
}
/**
* Tema claro/oscuro, system-first: sin elección explícita sigue al sistema
* operativo en vivo; el toggle persiste la elección en localStorage y desde
* ahí manda sobre el SO.
*
* El HTML se prerenderiza en claro; BaseLayout.astro fija data-rp-theme antes
* del primer paint y acá se lee al montar, así el render de hidratación
* coincide con el del servidor.
*/
function useRpTheme() {
	const [theme, setTheme] = useState("light");
	const [synced, setSynced] = useState(false);
	useEffect(() => {
		setTheme(readDocumentTheme());
		setSynced(true);
	}, []);
	useEffect(() => {
		if (synced) document.documentElement.setAttribute("data-rp-theme", theme);
	}, [theme, synced]);
	useEffect(() => {
		if (!window.matchMedia) return void 0;
		const mq = window.matchMedia("(prefers-color-scheme: dark)");
		const handleChange = (event) => {
			let stored = null;
			try {
				stored = localStorage.getItem(STORAGE_KEY);
			} catch {}
			if (stored === "light" || stored === "dark") return;
			setTheme(event.matches ? "dark" : "light");
		};
		mq.addEventListener("change", handleChange);
		return () => mq.removeEventListener("change", handleChange);
	}, []);
	const toggleTheme = () => {
		setTheme((t) => {
			const next = t === "dark" ? "light" : "dark";
			try {
				localStorage.setItem(STORAGE_KEY, next);
			} catch {}
			return next;
		});
	};
	return {
		theme,
		toggleTheme
	};
}
//#endregion
//#region src/i18n/config.js
var LOCALES = [
	"es",
	"en",
	"pt"
];
var HTML_LANG = {
	es: "es-419",
	en: "en-US",
	pt: "pt-BR"
};
var OG_LOCALE = {
	es: "es_AR",
	en: "en_US",
	pt: "pt_BR"
};
var LOCALE_LABELS = {
	es: "Español",
	en: "English",
	pt: "Português"
};
var HOME_PATH = {
	es: "/",
	en: "/en/",
	pt: "/pt/"
};
var PRIVACY_PATH = {
	es: "/privacidad/",
	en: "/en/privacy/",
	pt: "/pt/privacidade/"
};
var NOSOTROS_PATH = {
	es: "/nosotros/",
	en: "/en/about/",
	pt: "/pt/sobre/"
};
var EDUCACION_PATH = {
	es: "/educacion/",
	en: "/en/learn/",
	pt: "/pt/educacao/"
};
var idiomaDe = (locale) => LOCALES.includes(locale) ? locale : "es";
var IA_PATH = {
	es: "/ia/",
	en: "/en/ai/",
	pt: "/pt/ia/"
};
var HERRAMIENTAS_PATH = {
	es: "/herramientas/",
	en: "/en/tools/",
	pt: "/pt/ferramentas/"
};
var GUIA_PATH = {
	es: "/guia/",
	en: "/en/guide/",
	pt: "/pt/guia/"
};
var NOVEDADES_PATH = {
	es: "/novedades/",
	en: "/en/whats-new/",
	pt: "/pt/novidades/"
};
//#endregion
//#region src/i18n/locales/paginas.es.js
var paginas$5 = {
	nosotros: {
		meta: {
			title: "Nosotros · Rinde Plus",
			description: "Rinde Plus es una empresa de Alta Gracia, Córdoba, que junta agronomía y sistemas de información para que cada lote se decida con criterio agronómico. Quiénes somos y cómo trabajamos."
		},
		title: "Somos Rinde Plus",
		lead: "Mezclamos conocimiento agronómico y tecnología para que cada lote se decida con datos y con criterio.",
		bloques: [
			{
				titulo: "Quiénes somos",
				texto: "Un equipo de Alta Gracia, Córdoba, que junta dos mundos: el saber agronómico de quien camina el lote y la tecnología que lo lleva a cada decisión. Trabajamos en la misma mesa, y eso se nota en cada número de la plataforma."
			},
			{
				titulo: "Qué hacemos",
				texto: "Rinde Plus acompaña cada lote durante toda la campaña: cuánto puede rendir, cuánta agua tiene el suelo, qué dosis se paga, qué riesgos vienen y, al cierre, dónde se perdió rinde. Para productores, asesores y empresas del sector."
			},
			{
				titulo: "Cómo lo hacemos",
				texto: "Juntamos el suelo, el clima, las imágenes satelitales y la historia de cada lote, y los leemos con criterio agronómico. El resultado llega claro: en la plataforma, en informes y en un aviso por WhatsApp que se puede responder."
			}
		],
		idea: {
			kicker: "La idea",
			titulo: "Dos lotes vecinos pueden pedir decisiones distintas.",
			lead: "Rinde Plus existe para encontrar esa diferencia y explicarla: el suelo, el agua del perfil, la historia de cada ambiente y el clima de esa campaña, cruzados lote por lote."
		},
		equipo: {
			kicker: "Nuestro equipo",
			titulo: "Agronomía y software, en la misma mesa",
			bajada: "Cada número de la plataforma lo piensan juntos quienes conocen el campo y quienes construyen el software.",
			miembros: [
				{
					nombre: "Marcos Flesia",
					cargo: "CEO",
					profesion: "Ingeniero agrónomo",
					area: "agro"
				},
				{
					nombre: "Santiago Quesada",
					cargo: "CTO",
					profesion: "Ingeniero en sistemas de información",
					area: "sis"
				},
				{
					nombre: "Manuel Frías",
					profesion: "Ingeniero en sistemas de información",
					area: "sis"
				},
				{
					nombre: "Ángeles Sanz",
					profesion: "Ingeniera agrónoma",
					area: "agro"
				},
				{
					nombre: "Tomás Abrate",
					profesion: "Ingeniero en sistemas de información",
					area: "sis"
				}
			]
		},
		dosLotes: {
			aria: "Dos lotes vecinos con mapas de ambientes distintos y un aviso distinto para cada uno",
			a: {
				nombre: "Lote 14",
				aviso: "Conviene fertilizar el ambiente alto."
			},
			b: {
				nombre: "Lote 15",
				aviso: "El agua limita: fertilizar no se paga."
			}
		},
		anatomia: {
			kicker: "Cómo pensamos cada número",
			titulo: "Anatomía de un aviso",
			bajada: "Cada aviso dice qué se midió, con qué criterio se leyó y qué conviene hacer. Este es uno del balance hídrico, como llega por WhatsApp.",
			mensaje: {
				encabezado: "Estrés hídrico · Alerta temprana",
				medido: "Agua útil 52,3 % · DPV 1,2 kPa",
				criterio: "Umbral 60 % · DPV máx. 1,7 · tres días seguidos",
				decision: "Aplicar si el pronóstico sube el DPV.",
				lote: "Lote 14 · ambiente bajo",
				hora: "7:02"
			},
			partes: [
				{
					titulo: "Lo medido",
					texto: "El agua útil sale del balance hídrico del ambiente, día por día; el DPV, de la temperatura y la humedad en la ubicación del lote."
				},
				{
					titulo: "El criterio",
					texto: "El umbral depende del cultivo y de la etapa en la que está. Un día suelto no alcanza: la alerta pide tres días seguidos."
				},
				{
					titulo: "La decisión",
					texto: "El nivel dice qué tan grave es y qué conviene hacer. Si faltara un dato, el aviso lo diría en lugar de inventarlo."
				}
			]
		},
		compromisos: {
			titulo: "Nuestros compromisos",
			items: [
				{
					titulo: "No inventamos datos.",
					texto: "Un día sin clima queda como hueco y un análisis que falta se avisa. Mejor un número menos que uno falso."
				},
				{
					titulo: "No usamos cajas negras.",
					texto: "Cada cálculo sigue una regla que se puede leer y discutir con el asesor."
				},
				{
					titulo: "No reemplazamos al agrónomo.",
					texto: "Le sacamos de encima el trabajo de juntar datos para que tenga más tiempo en el campo."
				},
				{
					titulo: "Recomendamos con independencia.",
					texto: "La recomendación sale del lote, no de un producto. Si la simulación muestra que una dosis no se paga, la plataforma lo dice."
				}
			]
		},
		lugar: {
			kicker: "Dónde estamos",
			titulo: "Alta Gracia, Córdoba",
			texto: "En el centro del país agrícola, cerca de los lotes que seguimos. Rinde Plus® es una marca de Conextion S.A.S.",
			direccion: "Concejal Lorusso 762, Alta Gracia, Córdoba, Argentina",
			mapa: "Ver en el mapa"
		}
	},
	educacion: {
		meta: {
			title: "Lo que hay detrás de cada número · Rinde Plus",
			description: "Nueve conceptos agronómicos y cómo se ven en Rinde Plus: ambientes, ley del mínimo, agua útil, carry-over, dosis óptima, balance hídrico, DPV, NDVI y brecha."
		},
		kicker: "Educación",
		title: "Lo que hay detrás de cada número",
		lead: "Los conceptos agronómicos detrás de cada decisión del lote, qué significan y cómo se ven en Rinde Plus. Ordenados por momento de la campaña.",
		mapa: "Los nueve conceptos",
		enPlataforma: "En Rinde Plus",
		momentos: [
			{
				id: "planificar",
				nombre: "Planificar"
			},
			{
				id: "preparar",
				nombre: "Preparar el lote"
			},
			{
				id: "fertilizar",
				nombre: "Fertilizar"
			},
			{
				id: "acompanar",
				nombre: "Acompañar el cultivo"
			},
			{
				id: "cerrar",
				nombre: "Cerrar y aprender"
			}
		],
		probar: "Para probar",
		comoSeLee: "Cómo se lee",
		lecciones: [
			{
				id: "ambientes",
				momento: "planificar",
				termino: "Ambientes",
				definicion: "Zonas del lote que se comportan de forma parecida por su suelo, su relieve y su historia. Un mismo lote puede tener ambientes alto, medio y bajo, que rinden distinto y piden manejos distintos.",
				lectura: "Antes de comparar números, mirar de qué ambiente es cada uno: un rinde bajo en el ambiente bajo puede ser un buen resultado.",
				plataforma: {
					donde: "Ambientes y ensayos",
					texto: "Cada ambiente se dibuja sobre la imagen satelital con su propio color, y ese color lo acompaña en toda la plataforma: los gráficos, los indicadores y las tablas del lote se separan por ambiente."
				},
				etiquetas: {
					alto: "Alto",
					medio: "Medio",
					bajo: "Bajo"
				}
			},
			{
				id: "ley-del-minimo",
				momento: "planificar",
				termino: "Ley del mínimo",
				definicion: "El rinde queda limitado por el nutriente más escaso, aunque los demás sobren. Y por encima de todos está el agua: ningún nutriente lleva el rinde más allá de lo que permite el agua del ciclo.",
				lectura: "Fertilizar un nutriente que no limita no suma rinde. El que importa es el más corto.",
				plataforma: {
					donde: "Brechas de rendimiento",
					texto: "Aparece como el rinde base de cada ambiente: lo que el suelo da sin fertilizar, en una barra con forma de silo. Debajo se indica qué nutriente pone el techo, por ejemplo «Limitación por nitrógeno (N)»."
				},
				demo: {
					ejemplo: "Ejemplo con maíz",
					pista: "Tocar una barra para fertilizar ese nutriente.",
					nutrientes: [
						"Nitrógeno",
						"Fósforo",
						"Potasio",
						"Calcio",
						"Magnesio",
						"Azufre"
					],
					simbolos: [
						"N",
						"P",
						"K",
						"Ca",
						"Mg",
						"S"
					],
					techo: "Techo del agua",
					rinde: "Rinde",
					limita: "Limita",
					agua: "el agua",
					fertilizar: (n) => `Fertilizar con ${n}`,
					reiniciar: "Volver a empezar"
				}
			},
			{
				id: "agua-util",
				momento: "preparar",
				termino: "Agua útil",
				definicion: "El agua del suelo que el cultivo puede aprovechar. Va de 0 % en el punto de marchitez, cuando el cultivo ya no puede sacar agua, a 100 % en la capacidad de campo, lo máximo que el suelo retiene.",
				lectura: "Un 0 % no es suelo seco: es agua que el cultivo ya no puede usar. Lo que importa es cuánto falta para el umbral del cultivo.",
				plataforma: {
					donde: "Balance hídrico",
					texto: "Un indicador circular muestra el agua útil en porcentaje, en verde, amarillo o rojo según qué tan cerca está el cultivo de su umbral de estrés. En el tablero del lote se ve por ambiente y, en el análisis de suelo, capa por capa."
				},
				etiquetas: {
					pmp: "Punto de marchitez",
					cc: "Capacidad de campo",
					umbral: "Umbral",
					hoy: "Hoy"
				}
			},
			{
				id: "carry-over",
				momento: "preparar",
				termino: "Carry-over de herbicidas",
				definicion: "La parte de un herbicida que sigue en el suelo después de aplicado y puede dañar al cultivo que viene. Se degrada más rápido con calor y lluvia, y depende del suelo y del principio activo.",
				lectura: "Lo que cuenta es el residuo el día de la siembra, no el de la aplicación. Si a la siembra supera el límite del marbete, hay que esperar.",
				plataforma: {
					donde: "Herbicidas",
					texto: "Una curva muestra cómo baja el residuo de cada herbicida, con la fecha de hoy y la de siembra marcadas. Al lado, los días de espera y una alerta por color, de muy baja a muy alta, según lo que tolera el próximo cultivo."
				},
				etiquetas: {
					aplicacion: "Aplicación",
					siembra: "Siembra",
					limite: "Límite del marbete",
					espera: "Días de espera"
				}
			},
			{
				id: "dosis-optima",
				momento: "fertilizar",
				termino: "Dosis óptima económica",
				definicion: "El rinde sube con la dosis pero cada kilo de fertilizante suma menos que el anterior. La dosis óptima económica es donde el último kilo todavía se paga con el grano que agrega, antes del rinde máximo.",
				lectura: "Ir por el rinde máximo casi nunca es negocio: los últimos kilos de fertilizante cuestan más de lo que devuelven.",
				plataforma: {
					donde: "Curvas de respuesta",
					texto: "Cada dosis aplicada se ve como un punto contra el rinde que logró, por ambiente, con una línea de tendencia que muestra dónde la respuesta se aplana. El análisis económico de la fertilización suma la ganancia y el retorno de cada aplicación."
				},
				etiquetas: {
					dosis: "Dosis",
					rinde: "Rinde",
					optima: "Óptima económica",
					maximo: "Máximo"
				}
			},
			{
				id: "balance-hidrico",
				momento: "acompanar",
				termino: "Balance hídrico y período crítico",
				definicion: "La cuenta diaria del agua del suelo: suma la lluvia y el riego y descuenta lo que consume el cultivo. Por debajo del umbral, el cultivo sufre. El período crítico son las etapas en las que esa falta más afecta al rinde.",
				lectura: "El mismo déficit pesa mucho más en el período crítico. Ahí conviene mirar el pronóstico de las dos semanas que vienen.",
				plataforma: {
					donde: "Balance hídrico",
					texto: "Un gráfico diario desde la siembra sigue el agua útil frente al umbral de estrés, con las lluvias debajo. El período crítico se marca como una franja roja, y la plataforma cuenta los días que faltan para que empiece."
				},
				etiquetas: {
					umbral: "Umbral",
					critico: "Período crítico",
					hoy: "Hoy",
					pronostico: "Pronóstico"
				}
			},
			{
				id: "dpv",
				momento: "acompanar",
				termino: "Déficit de presión de vapor",
				definicion: "El DPV mide qué tan seco está el aire: la diferencia entre el vapor que podría tener a esa temperatura y el que tiene. Alto, el aire le exige agua al cultivo; bajo, el aire húmedo favorece a los hongos.",
				lectura: "Un día suelto fuera de rango la planta lo aguanta. Lo que pesa son varios días seguidos.",
				plataforma: {
					donde: "Balance hídrico y clima de la campaña",
					texto: "Un indicador en kPa dice si el DPV está bien, si hay riesgo fúngico o si es excesivo, y en el clima de la campaña cada día lleva su estado. Los días de DPV alto también llegan en el aviso por WhatsApp."
				},
				etiquetas: {
					alto: "Aire seco",
					sano: "Zona sana",
					bajo: "Riesgo fúngico",
					dias: "Días"
				}
			},
			{
				id: "ndvi",
				momento: "acompanar",
				termino: "NDVI",
				definicion: "Un índice que se calcula con la luz roja e infrarroja que refleja el cultivo, desde el satélite. Más alto, más biomasa verde y activa.",
				lectura: "Sirve para comparar: zonas del mismo lote o el mismo lote en otra fecha. Las nubes y su sombra lo engañan.",
				plataforma: {
					donde: "Mapas del lote",
					texto: "La imagen satelital se pinta sobre el lote con una escala de colores de 0 a 1, con la fecha de la imagen y las referencias a mano. Al pasar el cursor se lee el valor de cada punto."
				},
				etiquetas: {
					bajo: "Bajo",
					alto: "Alto",
					pixel: "Cada cuadro: 10 × 10 m"
				}
			},
			{
				id: "brecha",
				momento: "cerrar",
				termino: "Rinde potencial y brecha",
				definicion: "El potencial es el techo que pone el agua del ciclo. La brecha es lo que falta entre ese techo y lo que el lote rinde con los nutrientes del suelo, fertilizando o en la cosecha.",
				lectura: "Una brecha grande con agua de sobra suele hablar de nutrientes. Si el agua es la que limita, fertilizar más no la cierra.",
				plataforma: {
					donde: "Brechas de rendimiento",
					texto: "Un gráfico por ambiente pone lado a lado el rinde base, el rinde fertilizando, el potencial y lo cosechado. La distancia hasta el potencial es la brecha: la original y la que queda después de fertilizar."
				},
				etiquetas: {
					potencial: "Potencial",
					fertilizando: "Fertilizando",
					base: "Base",
					cosechado: "Cosechado",
					brecha: "Brecha"
				}
			}
		],
		fuentes: {
			titulo: "De dónde sale la información",
			corto: "Fuentes",
			bajada: "Cada cálculo de Rinde Plus se apoya en bibliografía agronómica reconocida, y el equipo lo ajusta y lo revisa con datos de lotes reales.",
			propio: "Cómo lo ajustamos",
			propios: [
				{
					titulo: "Modelos del equipo agronómico",
					texto: "El carry-over de herbicidas, los coeficientes de cultivo del balance hídrico y los requerimientos de nutrientes se calibran con planillas propias, a partir de los marbetes y de la experiencia de campo."
				},
				{
					titulo: "Revisiones con lotes reales",
					texto: "Los cálculos se revisan periódicamente con datos de campo de distintos lotes y ambientes, y se ajustan cuando lo que se mide no coincide con lo que se estima."
				},
				{
					titulo: "Los ensayos de cada lote",
					texto: "Las curvas de respuesta se arman con las franjas y los ambientes que carga cada productor, así la dosis se lee con datos de su propio campo."
				}
			],
			terceros: "Bibliografía",
			ver: "Ver",
			datos: "Datos",
			datosTexto: "Suelo de referencia propio, con GeoINTA, IDECOR y SoilGrids, ajustado con el análisis de cada lote. Clima de varios proveedores meteorológicos seleccionados. Imágenes Sentinel-2: contiene datos modificados de Copernicus Sentinel.",
			proximamente: {
				etiqueta: "Próximamente",
				titulo: "Todas nuestras fuentes, en un solo lugar",
				texto: "Vamos a reunir en un solo lugar nuestros trabajos técnicos y todas las fuentes en las que se apoya Rinde Plus, para que cualquiera pueda consultarlas y revisarlas."
			}
		}
	}
};
//#endregion
//#region src/i18n/locales/producto.es.js
var producto$2 = {
	ia: {
		meta: {
			title: "Rinde Plus en tu IA · Claude, ChatGPT y Gemini",
			description: "Con el conector MCP de Rinde Plus, Claude, ChatGPT y Gemini consultan las alertas, el clima y las campañas de cada lote, y con permiso cargan lluvias, aplicaciones y monitoreos."
		},
		kicker: "Rinde Plus en tu IA",
		titulo: "Tus lotes, en la conversación con tu IA",
		lead: "Rinde Plus se conecta con Claude, ChatGPT y Gemini. La IA consulta los datos de cada lote para responder, y con permiso carga lo que pasa en el campo: sin cambiar de pantalla, con la misma cuenta.",
		ctaConectar: "Cómo conectarla",
		ctaHablar: "Consultar al equipo",
		secciones: {
			que: "Qué es",
			ejemplos: "Ejemplos",
			puede: "Qué puede hacer",
			conectar: "Cómo conectarla",
			seguridad: "Seguridad"
		},
		que: {
			titulo: "Un conector, la IA de siempre",
			parrafos: ["MCP (Model Context Protocol) es el estándar abierto con el que una IA se conecta con otras herramientas. Rinde Plus tiene su propio conector: una dirección que se agrega una vez en la IA que ya se usa.", "Desde ahí la IA deja de responder con promedios de internet y pasa a hablar del campo propio: qué lotes tienen alertas, cuánto llovió en cada uno, en qué etapa está el cultivo o qué riesgo de carry-over tiene un herbicida."],
			clientes: "Funciona con"
		},
		ejemplos: {
			titulo: "Preguntas que ya se pueden hacer",
			bajada: "La IA elige qué consultar en Rinde Plus para cada pregunta y responde con los datos de la cuenta.",
			items: [
				{
					pregunta: "¿Qué lotes tienen alertas críticas hoy?",
					usa: "Alertas"
				},
				{
					pregunta: "¿Cuánto llovió en el Lote 14 en los últimos 15 días y qué dice el pronóstico?",
					usa: "Clima"
				},
				{
					pregunta: "Un resumen de las campañas de soja de La Esperanza, para mandarle al productor.",
					usa: "Lotes y campañas"
				},
				{
					pregunta: "¿Puedo sembrar maíz en el Lote 9 con el herbicida que se aplicó en junio?",
					usa: "Carry-over"
				},
				{
					pregunta: "Cargar 23 mm de lluvia de ayer en los lotes del campo Santa Rosa.",
					usa: "Carga de lluvia"
				},
				{
					pregunta: "Con este informe del laboratorio, cargar el análisis de suelo del Lote 3.",
					usa: "Análisis de suelo"
				}
			]
		},
		puede: {
			titulo: "Qué puede hacer",
			consultar: {
				titulo: "Consultar",
				texto: "Siempre disponible.",
				items: [
					"Lotes y campañas: cultivo, variedad, fecha de siembra, etapa y rinde",
					"Alertas de todos los lotes o de uno, con severidad y zonas",
					"Clima: lluvia y temperatura de 15 días y pronóstico de 15 días",
					"Riesgo de carry-over de herbicidas por zona y principio activo",
					"La documentación de Rinde Plus, para explicar alertas y cálculos"
				]
			},
			cargar: {
				titulo: "Cargar y cambiar datos",
				texto: "Sólo si se habilita al conectar, y con confirmación.",
				items: [
					"Lluvias y riegos",
					"Aplicaciones y monitoreos",
					"Rinde cosechado y datos de la campaña",
					"Análisis de suelo, también desde el informe del laboratorio",
					"De qué lotes llegan las alertas y las preferencias del asistente"
				]
			}
		},
		conectar: {
			titulo: "Cómo conectarla",
			bajada: "Tres pasos, una sola vez. Disponible para cualquier usuario con un plan activo.",
			url: "https://mcp.rindeplus.com",
			copiar: "Copiar",
			copiado: "Copiada",
			pasos: [
				{
					titulo: "Copiar la dirección",
					texto: "Es la misma para todas las IA."
				},
				{
					titulo: "Agregarla como conector",
					texto: "En la configuración de la IA, como conector personalizado o servidor MCP remoto."
				},
				{
					titulo: "Ingresar con Rinde Plus",
					texto: "Se abre el ingreso de Rinde Plus: ahí se elige si la IA sólo consulta o también carga datos."
				}
			],
			clientes: [
				{
					nombre: "Claude",
					texto: "En claude.ai o Claude Desktop: Configuración → Conectores → Agregar conector personalizado."
				},
				{
					nombre: "ChatGPT",
					texto: "Con el modo desarrollador activado: Configuración → Aplicaciones y conectores → Crear."
				},
				{
					nombre: "Gemini",
					texto: "En Gemini Enterprise o Gemini CLI, como servidor MCP remoto."
				}
			],
			tutoriales: "En la plataforma, en Tutoriales, hay un video paso a paso para cada una."
		},
		seguridad: {
			titulo: "Seguridad y control",
			items: [
				{
					titulo: "Sin compartir la contraseña",
					texto: "La conexión usa OAuth: se ingresa en Rinde Plus y la IA recibe un permiso, nunca la contraseña."
				},
				{
					titulo: "Consultar, o también cargar",
					texto: "Consultar viene siempre; cargar y cambiar datos es una casilla aparte al conectar."
				},
				{
					titulo: "Cada carga se confirma",
					texto: "Antes de escribir, la IA muestra qué va a cargar; sólo se guarda al confirmarlo."
				},
				{
					titulo: "Los permisos de la web",
					texto: "La IA ve sólo los lotes del usuario y hace sólo lo que su rol permite en la plataforma."
				},
				{
					titulo: "Conexión con vencimiento",
					texto: "Cada conexión dura 30 días; después se vuelve a ingresar."
				}
			]
		}
	},
	herramientas: {
		meta: {
			title: "Herramientas · Rinde Plus",
			description: "Clima, balance hídrico, suelo, ambientes, monitoreo, fertilización, margen, alertas e informes: todo lo que Rinde Plus mira en cada lote."
		},
		kicker: "Herramientas",
		titulo: "Todo lo que mira Rinde Plus en cada lote",
		lead: "Cada herramienta lee el lote con sus ambientes, su suelo y su clima, y todas comparten los mismos datos: lo que se carga una vez sirve en todas.",
		grupos: [
			{
				id: "clima-agua",
				titulo: "Clima y agua",
				resumen: "Lluvia, temperatura, agua útil y riego de cada lote.",
				items: [
					{
						icono: "clima",
						titulo: "Clima de la campaña",
						texto: "Lluvia, temperatura y humedad en la ubicación del lote, con el pronóstico de los próximos días."
					},
					{
						icono: "agua",
						titulo: "Balance hídrico",
						texto: "El agua útil del perfil, día por día y por ambiente, con el origen de cada valor."
					},
					{
						icono: "riego",
						titulo: "Riego",
						texto: "Cuánta agua hace falta para llegar al rinde objetivo, y el registro de cada riego."
					},
					{
						icono: "calor",
						titulo: "Calor y DPV",
						texto: "Déficit de presión de vapor con un rango propio para cada etapa del cultivo."
					}
				]
			},
			{
				id: "suelo",
				titulo: "Suelo",
				resumen: "Análisis, laboratorios, enmiendas y carry-over.",
				items: [
					{
						icono: "suelo",
						titulo: "Análisis de suelo",
						texto: "Química, textura, agua útil, compactación y densidad, interpretados con los rangos del método del laboratorio."
					},
					{
						icono: "laboratorio",
						titulo: "Laboratorios conectados",
						texto: "El laboratorio carga sus análisis directo en la planilla de la cuenta, con registro de cada cambio."
					},
					{
						icono: "enmienda",
						titulo: "Enmiendas",
						texto: "Qué corregir en el suelo y cuánto, por ambiente."
					},
					{
						icono: "herbicida",
						titulo: "Carry-over de herbicidas",
						texto: "Qué cultivo se puede sembrar después de cada aplicación, por zona y principio activo."
					}
				]
			},
			{
				id: "cultivo",
				titulo: "Cultivo y sanidad",
				resumen: "Ambientes, mapas, monitoreo y adversidades.",
				items: [
					{
						icono: "ambientes",
						titulo: "Ambientes y ensayos",
						texto: "El lote dividido en ambientes, con las franjas de ensayo de cada productor."
					},
					{
						icono: "satelite",
						titulo: "Mapas e imágenes",
						texto: "Índices satelitales Sentinel-2 y los mapas del lote en una misma vista."
					},
					{
						icono: "monitoreo",
						titulo: "Monitoreo",
						texto: "Visitas de campo con su ubicación; las del monitoreador quedan para revisar."
					},
					{
						icono: "adversidad",
						titulo: "Adversidades",
						texto: "Granizo, heladas o plagas, con fotos, videos e imágenes satelitales."
					},
					{
						icono: "vigia",
						titulo: "Estrés del cultivo",
						texto: "Índice VIG IA de estrés para decidir cuándo conviene un bioinsumo."
					}
				]
			},
			{
				id: "nutricion-margen",
				titulo: "Nutrición y margen",
				resumen: "Dosis, curvas de respuesta, brechas y margen.",
				items: [
					{
						icono: "dosis",
						titulo: "Fertilización",
						texto: "La dosis óptima económica por ambiente, con los precios del lote."
					},
					{
						icono: "curva",
						titulo: "Curvas de respuesta",
						texto: "Cuánto rinde cada kilo de nutriente, con los ensayos del propio campo."
					},
					{
						icono: "brecha",
						titulo: "Brechas de rendimiento",
						texto: "Rinde base, potencial, fertilizando y cosechado: dónde se perdió rinde."
					},
					{
						icono: "margen",
						titulo: "Análisis económico",
						texto: "El margen del lote y de cada ambiente antes de decidir."
					}
				]
			},
			{
				id: "avisos",
				titulo: "Avisos e informes",
				resumen: "Alertas por WhatsApp, informes en PDF y la IA.",
				items: [
					{
						icono: "alerta",
						titulo: "Alertas",
						texto: "Hídricas, de calor, de enfermedades y de fitotoxicidad, con su severidad y las zonas del lote."
					},
					{
						icono: "whatsapp",
						titulo: "Asistente por WhatsApp",
						texto: "Un aviso diario que se puede responder, y la carga de lluvias, riegos y monitoreos desde el chat."
					},
					{
						icono: "informe",
						titulo: "Informes en PDF",
						texto: "Del lote, de fertilización, hídrico y de sanidad, listos para compartir."
					},
					{
						icono: "ia",
						titulo: "Rinde Plus en tu IA",
						texto: "Los mismos datos en Claude, ChatGPT y Gemini.",
						pagina: "ia"
					}
				]
			}
		],
		verMas: "Ver más"
	},
	guia: {
		meta: {
			title: "Uso de la plataforma · Rinde Plus",
			description: "Primeros pasos en Rinde Plus: ingresar, cargar lotes y suelo, seguir la campaña, recibir avisos y compartir informes."
		},
		kicker: "Uso de la plataforma",
		titulo: "Primeros pasos en Rinde Plus",
		lead: "De la primera carga al primer aviso, en el orden en que se usa la plataforma.",
		secciones: {
			pasos: "Primeros pasos",
			ayuda: "Tutoriales y ayuda"
		},
		pasosTitulo: "Primeros pasos",
		pasosBajada: "Seis pasos, de la primera carga al primer aviso.",
		pasos: [
			{
				titulo: "Ingresar",
				texto: "En cloud.rindeplus.com, con el usuario que crea el administrador de la cuenta. En el celular se instala como una app.",
				enlace: "instalar"
			},
			{
				titulo: "Cargar campos y lotes",
				texto: "Empresas, campos, lotes y campañas desde el panel de administración, uno por uno o con la carga masiva de contornos."
			},
			{
				titulo: "Sumar el suelo",
				texto: "Los análisis se cargan en planilla, se importan desde el archivo del laboratorio o los carga el mismo laboratorio."
			},
			{
				titulo: "Seguir cada lote",
				texto: "La pantalla del lote junta clima, agua útil, ambientes, monitoreos, aplicaciones y alertas de la campaña."
			},
			{
				titulo: "Recibir los avisos",
				texto: "Cada usuario elige de qué empresas y lotes le llegan las alertas por WhatsApp. El aviso se puede responder."
			},
			{
				titulo: "Compartir y preguntar",
				texto: "Informes en PDF listos para mandar y, si se conecta, las mismas consultas desde Claude, ChatGPT o Gemini.",
				enlace: "ia"
			}
		],
		tutoriales: {
			titulo: "Tutoriales en video",
			texto: "Dentro de la plataforma, el botón Tutoriales abre videos cortos de cada pantalla, con buscador y un enlace para compartir cada uno.",
			ingresar: "Ingresar a la plataforma"
		},
		ayuda: {
			titulo: "Si algo no sale",
			texto: "El equipo responde por WhatsApp, con alguien que conoce la plataforma y el campo.",
			cta: "Escribir al equipo"
		}
	},
	novedades: {
		meta: {
			title: "Novedades · Rinde Plus",
			description: "Lo último que sumó la plataforma Rinde Plus, de lo más reciente a lo más viejo."
		},
		kicker: "Novedades",
		titulo: "Lo último en Rinde Plus",
		lead: "Lo que se sumó a la plataforma, de lo más reciente a lo más viejo.",
		entradas: [
			{
				fecha: "2026-12-02",
				tipo: "nuevo",
				area: "Rinde Plus en tu IA",
				titulo: "El análisis de suelo, desde el informe del laboratorio",
				texto: "Se le pasa a la IA el informe del laboratorio y carga el análisis del lote: antes pregunta lo que falta y muestra la vista previa. La carga se puede deshacer.",
				pagina: "ia"
			},
			{
				fecha: "2026-12-02",
				tipo: "nuevo",
				area: "Cuenta",
				titulo: "Cuentas vinculadas",
				texto: "Quien trabaja para varias cuentas las vincula desde su perfil y cambia de una a otra desde el header, con un solo ingreso."
			},
			{
				fecha: "2026-12-01",
				tipo: "mejora",
				area: "Adversidades",
				titulo: "Fotos, videos e imágenes satelitales en cada adversidad",
				texto: "Cada adversidad lleva sus fotos, capturas, videos, documentos o imágenes satelitales, guardados en privado."
			},
			{
				fecha: "2026-11-30",
				tipo: "nuevo",
				area: "Suelo",
				titulo: "Usuario laboratorio",
				texto: "Cada cuenta puede darle a su laboratorio un usuario propio para cargar los análisis directo en sus planillas, con registro de cada cambio.",
				pagina: "herramientas"
			},
			{
				fecha: "2026-11-30",
				tipo: "mejora",
				area: "Alertas",
				titulo: "Elegir de qué lotes llegan las alertas",
				texto: "Cada usuario apaga o prende las alertas de WhatsApp por empresa, campo o lote, también pidiéndoselo al asistente o a la IA."
			},
			{
				fecha: "2026-11-30",
				tipo: "mejora",
				area: "Monitoreo",
				titulo: "Monitoreos con revisión",
				texto: "Las visitas del monitoreador quedan pendientes hasta que las revisa el responsable, y la home filtra los lotes con visitas por revisar."
			},
			{
				fecha: "2026-11-26",
				tipo: "nuevo",
				area: "Cultivos de servicio",
				titulo: "Avisos de secado por WhatsApp",
				texto: "El asistente avisa cuándo conviene secar el cultivo de servicio, pregunta si ya se hizo y lo registra."
			},
			{
				fecha: "2026-11-26",
				tipo: "mejora",
				area: "Clima",
				titulo: "DPV con rango por etapa",
				texto: "El déficit de presión de vapor se calcula para el día completo y cada etapa del cultivo tiene su propio rango."
			}
		],
		tipos: {
			nuevo: "Nuevo",
			mejora: "Mejora"
		},
		ver: "Ver más"
	}
};
//#endregion
//#region src/i18n/locales/ui.es.js
var ui_es_default = {
	ui: {
		ventana: "cloud.rindeplus.com",
		momentos: {
			planificar: "Ambientes y ensayos",
			preparar: "Herbicidas",
			fertilizar: "Curvas de Respuesta",
			acompanar: "Clima de la campaña",
			cerrar: "Brechas de rendimiento"
		},
		agua: {
			titulo: "Balance hídrico",
			etiqueta: "Agua útil",
			estado: "Alerta",
			ambientes: "Agua útil por ambiente",
			zonas: [
				{
					nombre: "Alto",
					valor: 62,
					nivel: "ok"
				},
				{
					nombre: "Medio",
					valor: 48,
					nivel: "alerta"
				},
				{
					nombre: "Bajo",
					valor: 31,
					nivel: "critico"
				}
			],
			pie: "Faltan 12 días para el inicio del Período Crítico"
		},
		alertas: {
			titulo: "Alertas",
			accion: "Acción recomendada:",
			items: [
				{
					nivel: "critico",
					rotulo: "Crítico",
					titulo: "Estrés hídrico severo",
					lote: "Lote 14 · La Esperanza",
					texto: "evaluar el riego en el ambiente bajo.",
					seccion: "Balance hídrico"
				},
				{
					nivel: "alerta",
					rotulo: "Alerta",
					titulo: "Período crítico próximo",
					lote: "Lote 9 · San Carlos",
					texto: "revisar el agua útil antes de la floración.",
					seccion: "Ciclo"
				},
				{
					nivel: "info",
					rotulo: "Info",
					titulo: "Riesgo de carry-over",
					lote: "Lote 3 · Santa Rosa",
					texto: "Atrazina, próximo cultivo maíz.",
					seccion: "Herbicidas"
				}
			]
		},
		whatsapp: {
			contacto: "Rinde Plus",
			hora: "7:02",
			saludo: "Hola 👋 Te compartimos el estado actual de tus lotes:",
			campo: "En *San Carlos*:",
			lineas: [
				"Se esperan 42,5 mm en 14 días",
				"Temperatura máxima: 33 °C el 12/11",
				"DPV alto: del 10/11 al 12/11"
			],
			cierre: "Tenés alertas de estrés hídrico y carry-over en 3 lotes. ¿Querés saber más?",
			boton: "Ver detalle",
			respuesta: "Ver detalle",
			detalle: {
				titulo: "*Alertas por lote*",
				lote: "_Lote 14_ · La Esperanza (Soja)",
				lineas: ["Estrés hídrico: agua útil 31 % (umbral 50 %)", "Riesgo de carry-over: Atrazina, próximo cultivo maíz"],
				hora: "7:03"
			}
		},
		mapa: {
			titulo: "Mapas del lote",
			capa: "NDVI",
			fecha: "28 nov",
			escala: ["Absoluta", "Relativa"],
			bajo: "Bajo",
			alto: "Alto"
		},
		suelo: {
			titulo: "Análisis de suelo",
			muestra: "Lote 14 · 0–20 cm",
			filas: [
				{
					rotulo: "Materia orgánica",
					valor: "2,8 %",
					nivel: "alerta",
					estado: "Medio"
				},
				{
					rotulo: "Fósforo (Bray)",
					valor: "9 ppm",
					nivel: "critico",
					estado: "Bajo"
				},
				{
					rotulo: "pH",
					valor: "6,1",
					nivel: "ok",
					estado: "Adecuado"
				},
				{
					rotulo: "Nitratos",
					valor: "14 ppm",
					nivel: "alerta",
					estado: "Medio"
				}
			]
		},
		clima: {
			titulo: "Clima",
			lluvia: "Lluvia",
			dias: [
				{
					dia: "Hoy",
					cielo: "sol",
					max: 31,
					min: 17,
					mm: 0
				},
				{
					dia: "Jue",
					cielo: "nubes-sol",
					max: 29,
					min: 16,
					mm: 0
				},
				{
					dia: "Vie",
					cielo: "lluvia",
					max: 24,
					min: 15,
					mm: 18
				},
				{
					dia: "Sáb",
					cielo: "lluvia",
					max: 22,
					min: 13,
					mm: 12
				},
				{
					dia: "Dom",
					cielo: "nubes",
					max: 25,
					min: 12,
					mm: 0
				},
				{
					dia: "Lun",
					cielo: "sol",
					max: 28,
					min: 14,
					mm: 0
				}
			]
		},
		fert: {
			titulo: "Análisis económico de la fertilización",
			resumen: "Resumen del lote",
			filas: [
				{
					rotulo: "Respuesta estimada",
					valor: "0,8 tn/ha"
				},
				{
					rotulo: "Ingreso extra",
					valor: "USD 152/ha"
				},
				{
					rotulo: "Gasto",
					valor: "USD 96/ha"
				}
			],
			ganancia: {
				rotulo: "Ganancia estimada",
				valor: "USD 56/ha"
			}
		},
		lote: {
			nombre: "Lote 14",
			detalle: "La Esperanza · Soja · 86 ha",
			ambiente: "Ambiente alto",
			rinde: "4.200 kg/ha potencial"
		},
		tablero: {
			titulo: "Lotes",
			resumen: "12 lotes · 3 con alertas",
			filas: [
				{
					lote: "Lote 14",
					cultivo: "Soja",
					nivel: "critico",
					agua: 31
				},
				{
					lote: "Lote 9",
					cultivo: "Maíz",
					nivel: "alerta",
					agua: 48
				},
				{
					lote: "Lote 3",
					cultivo: "Soja",
					nivel: "ok",
					agua: 66
				},
				{
					lote: "Lote 7",
					cultivo: "Girasol",
					nivel: "ok",
					agua: 71
				}
			]
		}
	},
	mosaico: {
		titulo: "Todo el lote, en un solo lugar",
		bajada: "Clima, suelo, mapas y margen cruzados para cada lote. Así se ven algunas de las herramientas.",
		cta: "Ver todas las herramientas",
		tarjetas: {
			agua: {
				rotulo: "Balance hídrico",
				texto: "El agua útil de cada lote y de cada ambiente, con el umbral de su etapa."
			},
			whatsapp: {
				rotulo: "Aviso por WhatsApp",
				texto: "Un resumen diario de los lotes, que se puede responder para pedir el detalle."
			},
			alertas: {
				rotulo: "Alertas",
				texto: "Qué lote necesita atención hoy y qué conviene hacer."
			},
			mapa: {
				rotulo: "Mapas del lote",
				texto: "Índices satelitales y ambientes en una misma vista."
			},
			clima: {
				rotulo: "Clima",
				texto: "Lluvia, temperatura y pronóstico en la ubicación del lote."
			},
			fert: {
				rotulo: "Análisis económico",
				texto: "Si la dosis se paga, con los precios cargados en el lote."
			}
		}
	}
};
//#endregion
//#region src/i18n/locales/es.jsx
var paginas$4 = {
	...paginas$5,
	...producto$2
};
var APP$2 = /* @__PURE__ */ jsx("a", {
	className: "rp-install__link",
	href: APP_URL,
	children: "cloud.rindeplus.com"
});
var es = {
	...ui_es_default,
	paginas: paginas$4,
	meta: {
		title: "Rinde Plus · Inteligencia agronómica para cada lote",
		description: "Rinde Plus integra el clima, el suelo, los ambientes y la historia de cada lote y los convierte en decisiones: qué hacer, cuándo y si conviene."
	},
	whatsapp: {
		message: "Hola, quiero más información sobre Rinde Plus",
		cta: "Hablemos por WhatsApp"
	},
	header: {
		openMenu: "Abrir menú",
		nav: {
			producto: "Producto",
			herramientas: "Herramientas",
			recursos: "Recursos",
			about: "Nosotros",
			contact: "Contacto"
		},
		paneles: {
			producto: {
				inicio: {
					titulo: "Página principal",
					items: {
						impacto: {
							titulo: "Impacto",
							texto: "Hectáreas, grano y carbono de la última campaña."
						},
						campania: {
							titulo: "Cómo acompaña la campaña",
							texto: "Del plan al cierre, en cinco momentos."
						},
						beneficios: {
							titulo: "Por qué Rinde Plus",
							texto: "El lote y no el promedio, con recomendaciones independientes."
						}
					}
				},
				ia: {
					titulo: "Rinde Plus en tu IA",
					texto: "Tus lotes en Claude, ChatGPT y Gemini, con un conector MCP.",
					cta: "Ver cómo funciona"
				}
			},
			herramientas: { ver: "Todas las herramientas" },
			recursos: {
				guia: {
					titulo: "Uso de la plataforma",
					instalar: "La app en el celular"
				},
				educacion: { titulo: "Educación" }
			},
			contacto: {
				oficina: "Oficina",
				copiar: "Copiar el mail",
				copiado: "Copiado",
				escribir: "Escribir un mail"
			}
		},
		subnav: "Secciones de esta página",
		secciones: {
			impacto: "Impacto",
			funcionalidades: "Plataforma",
			herramientas: "Herramientas",
			beneficios: "Ventajas",
			instalar: "App",
			contacto: "Contacto"
		},
		themeDark: "Modo oscuro",
		themeLight: "Modo claro",
		themeSwitchAria: "Cambiar entre modo claro y oscuro",
		toLight: "Activar modo claro",
		toDark: "Activar modo oscuro",
		login: "Ingresar",
		loginLong: "Ingresar a la plataforma",
		language: "Idioma",
		logoAlt: "Rinde Plus"
	},
	destacados: {
		titulo: "Destacados",
		items: [{
			id: "ia",
			pagina: "ia",
			kicker: "Rinde Plus en tu IA",
			titulo: "Tus lotes, en la conversación con tu IA",
			texto: "Con el conector MCP de Rinde Plus, la IA que ya se usa a diario consulta las alertas, el clima y las campañas de cada lote, y con permiso carga lluvias, aplicaciones o monitoreos. Siempre con los datos de la cuenta, nunca con promedios de internet.",
			puntos: [
				"Claude, ChatGPT y Gemini",
				"Consulta y carga, con confirmación",
				"Ingreso con la cuenta de Rinde Plus"
			],
			cta: "Ver cómo funciona",
			visual: "chat"
		}]
	},
	chatIa: {
		aria: "Ejemplo de conversación con una IA conectada a Rinde Plus",
		pregunta: "¿Qué lotes tienen alerta de estrés hídrico esta semana?",
		herramienta: "Consultó Rinde Plus",
		respuesta: "Dos lotes de La Esperanza están en alerta:",
		lotes: [{
			nombre: "Lote 14 (soja)",
			texto: "agua útil en 48 %, debajo del umbral de la etapa."
		}, {
			nombre: "Lote 9 (maíz)",
			texto: "55 %, cerca del umbral."
		}],
		cierre: "El pronóstico no trae lluvia hasta el jueves. ¿Cargo el riego del Lote 14?",
		composer: "Responder…",
		enviar: "Enviar"
	},
	hero: {
		titleA: "Inteligencia agronómica",
		titleB: "para cada lote",
		subtitle: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Rinde Plus integra el clima, el suelo, los ambientes y la historia de cada lote y los convierte en ",
			/* @__PURE__ */ jsx("strong", { children: "decisiones" }),
			": qué hacer, cuándo y si conviene."
		] }),
		ctaTalk: "Hablemos de tus lotes",
		ctaCampaign: "Ver la plataforma",
		mapAria: "Lote dibujado con su mapa de vigor por ambientes, surcos de siembra y curvas de nivel",
		avisos: {
			planificar: {
				titulo: "Planificación",
				texto: "Rinde potencial por ambiente, listo."
			},
			preparar: {
				titulo: "Suelo",
				texto: "Análisis de suelo interpretado."
			},
			fertilizar: {
				titulo: "Fertilización",
				texto: "Dosis óptima económica por ambiente."
			},
			sequia: {
				titulo: "Alerta hídrica",
				texto: "Riego necesario para llegar al rinde objetivo."
			},
			calor: {
				titulo: "Alerta de calor",
				texto: "Estrés térmico previsto para los próximos días."
			},
			lluvia: {
				titulo: "Alerta sanitaria",
				texto: "Riesgo de enfermedades fúngicas después de la lluvia."
			},
			cerrar: {
				titulo: "Cierre de campaña",
				texto: "Brecha de rinde por ambiente, calculada."
			}
		}
	},
	trusted: { title: "Confían en nosotros" },
	impacto: {
		title: "Más grano y más captura de CO₂",
		subtitle: (d) => `Números de la campaña ${d.campana} en los lotes que sigue Rinde Plus.`,
		indicadores: {
			hectareas: (d) => `monitoreadas en la última campaña (${d.campana})`,
			grano: () => "de grano extra por el manejo de brechas",
			carbono: () => "de CO₂ extra que queda en el suelo",
			suelo: () => "análisis de suelo interpretados"
		},
		pista: "Los indicadores con flecha abren el detalle por cultivo",
		cerrar: "Cerrar detalle",
		cultivos: {
			maiz: "Maíz",
			soja: "Soja",
			trigo: "Trigo",
			girasol: "Girasol",
			otros: "Otros cultivos"
		},
		total: "Total",
		tablas: {
			hectareas: {
				titulo: (d) => `Hectáreas por cultivo, campaña ${d.campana}`,
				columnas: [
					"Cultivo",
					"Hectáreas",
					"Parte",
					"Rinde promedio (kg/ha)"
				]
			},
			grano: {
				titulo: (d) => `Grano extra por cultivo, campaña ${d.campana}`,
				columnas: [
					"Cultivo",
					"kg/ha extra",
					"Grano extra"
				]
			},
			carbono: {
				titulo: (d) => `Carbono extra por cultivo (t CO₂), campaña ${d.campana}`,
				columnas: [
					"Cultivo",
					"Fijado",
					"Vuelve al suelo",
					"Queda estable"
				]
			},
			suelo: {
				titulo: (d) => `Análisis de suelo por cultivo, campaña ${d.campana}`,
				columnas: [
					"Cultivo",
					"Análisis",
					"Parte"
				]
			}
		},
		pie: { linea: (d) => `+${d.historia} ha de datos productivos en ${d.campanas} campañas (${d.desde} a ${d.hasta})` }
	},
	fx: {
		title: "Qué hace Rinde Plus",
		subtitle: "Una sola herramienta que acompaña cada lote durante toda la campaña, del plan al cierre.",
		momentos: "Momentos de la campaña",
		siguiente: "Siguiente",
		anterior: "Anterior",
		volverInicio: "Volver al inicio",
		charts: {
			zones: [
				"Alto",
				"Medio",
				"Bajo"
			],
			potentialCaption: "Rinde base y potencial por ambiente",
			residueCaption: "Residuo y riesgo de fitotoxicidad",
			doseCaption: "Dosis óptima económica",
			today: "Hoy",
			forecastCaption: "Clima y pronóstico del lote",
			fourYields: [
				"Potencial",
				"Fertilizando",
				"Cosechado",
				"Base"
			],
			gapCaption: "Brecha de rendimiento"
		},
		panels: {
			planificar: {
				tag: "Planificar",
				name: "El rinde que puede dar cada lote",
				description: "Cuánto puede rendir cada ambiente del lote, según su suelo, el análisis propio y el agua de la campaña.",
				bullets: [
					"Suelo de referencia y análisis propio",
					"Riego necesario para el rinde objetivo",
					"Rinde base y potencial de cada ambiente"
				]
			},
			preparar: {
				tag: "Preparar el lote",
				name: "El agua del perfil y el residuo de herbicidas",
				description: "El agua que usa el cultivo de servicio frente a un barbecho, y cuánto herbicida queda según lluvia, riego y fecha.",
				bullets: [
					"Alerta de fitotoxicidad para el próximo cultivo",
					"Aplicaciones de la campaña anterior incluidas",
					"Análisis de suelo y plan de enmiendas"
				]
			},
			fertilizar: {
				tag: "Fertilizar",
				name: "La dosis que se paga",
				description: "Simulación por producto y dosis con el balance de nutrientes, la curva de respuesta y los precios cargados en el lote.",
				bullets: [
					"Dosis óptima económica por lote",
					"Rinde fertilizando, sin pasar el potencial",
					"Margen bruto por lote y por ambiente"
				]
			},
			acompanar: {
				tag: "Acompañar el cultivo",
				name: "Avisos de lo que viene en cada lote",
				description: "Clima y pronóstico por lote, y monitoreo a campo con catálogos de malezas, plagas y enfermedades.",
				bullets: [
					"Alertas de estrés térmico y enfermedades",
					"Recomendación que pasa al plan de aplicaciones",
					"Avisos diarios por WhatsApp, que se responden"
				]
			},
			cerrar: {
				tag: "Cerrar y aprender",
				name: "Dónde se perdió rinde",
				description: "Lo que podía rendir cada lote contra lo cosechado, y el plan contra lo realizado, en rinde y en margen.",
				bullets: [
					"Brecha de rendimiento por lote y por ambiente",
					"Mapa de análisis entre lotes y campañas",
					"Vista consolidada por empresa"
				]
			}
		}
	},
	benefits: {
		aria: "Por qué Rinde Plus",
		roledesc: "carrusel",
		slideRoledesc: "punto",
		slideLabel: (i, n) => `${i} de ${n}`,
		prev: "Punto anterior",
		next: "Punto siguiente",
		dotLabel: (i, title) => `Punto ${i}: ${title}`,
		items: [
			{
				title: "Tu lote, no el promedio",
				copy: "Cada decisión parte del clima, el suelo y la historia de ese lote, no de lo típico de la zona.",
				detail: "Dibujado sobre imagen satelital con sus ambientes. Dos lotes vecinos pueden pedir decisiones distintas."
			},
			{
				title: "Más lotes, sin perder detalle",
				copy: "Clima, suelo, ambientes, monitoreo e historia ya cruzados en un solo lugar, sin armar planillas.",
				detail: "El tiempo que se iba en juntar datos queda para recorrer el campo y decidir."
			},
			{
				title: "Qué hacer y cuándo",
				copy: "No solo ver el lote en un mapa: saber qué conviene hacer y en qué momento.",
				detail: "Alertas de clima, enfermedades y fitotoxicidad, y un aviso diario por WhatsApp que se puede responder."
			},
			{
				title: "Independiente",
				copy: "Rinde Plus no vende insumos: a\xA0veces la mejor decisión es no aplicar.",
				detail: "Antes de aplicar, la simulación con los precios del lote muestra si la dosis se paga."
			}
		]
	},
	cta: {
		title: "Hablemos de tus lotes",
		vision: "Nuestra visión: que cada lote se decida con criterio agronómico, no solo los de quien puede pagarse un equipo técnico.",
		button: "Hablemos por WhatsApp",
		hint: "Sin formularios · respuesta del equipo en menos de 24 h"
	},
	install: {
		titleA: "Rinde Plus en el celular,",
		titleB: "como una app",
		subtitle: "Se instala desde el navegador en cuatro pasos, sin pasar por ninguna tienda.",
		ios: {
			name: "iPhone",
			steps: [
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Abrir ",
					APP$2,
					" en ",
					/* @__PURE__ */ jsx("strong", { children: "Safari" }),
					"."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Tocar ",
					/* @__PURE__ */ jsx("strong", { children: "Compartir" }),
					" ",
					/* @__PURE__ */ jsx(LuShare, {
						className: "rp-install__inline-icon",
						"aria-hidden": "true"
					}),
					", en la barra de abajo."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Elegir ",
					/* @__PURE__ */ jsx("strong", { children: "Agregar a pantalla de inicio" }),
					"."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Tocar ",
					/* @__PURE__ */ jsx("strong", { children: "Agregar" }),
					" para confirmar."
				] })
			]
		},
		android: {
			name: "Android",
			steps: [
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Abrir ",
					APP$2,
					" en ",
					/* @__PURE__ */ jsx("strong", { children: "Chrome" }),
					"."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Tocar el menú ",
					/* @__PURE__ */ jsx("strong", { children: "⋮" }),
					" de arriba a la derecha."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Elegir ",
					/* @__PURE__ */ jsx("strong", { children: "Instalar app" }),
					" o ",
					/* @__PURE__ */ jsx("strong", { children: "Agregar a pantalla principal" }),
					"."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Tocar ",
					/* @__PURE__ */ jsx("strong", { children: "Instalar" }),
					" para confirmar."
				] })
			]
		}
	},
	credits: {
		lead: "Fotos",
		via: "vía Wikimedia Commons",
		photos: [
			"Lotes de la pampa desde el avión, Murray Foubister",
			"Sembrado de soja en Argentina, Alfonso",
			"Girasol pampeano, Emilio Küffer",
			"Cosecha de soja, Clasonsf"
		]
	},
	footer: {
		email: "Email",
		emailAria: "Enviar email a inforindeplus@gmail.com",
		instagram: "Instagram",
		instagramAria: "Abrir Instagram de Rinde Plus",
		whatsapp: "WhatsApp",
		whatsappAria: "Abrir chat de WhatsApp",
		officeAria: "Ver ubicación en Google Maps",
		rights: "Todos los derechos reservados.",
		made: "Hecho con datos y criterio agronómico",
		legalNav: "Información legal",
		privacy: "Política de privacidad"
	}
};
//#endregion
//#region src/i18n/locales/paginas.en.js
var paginas$3 = {
	nosotros: {
		meta: {
			title: "About · Rinde Plus",
			description: "Rinde Plus is a company from Alta Gracia, Córdoba, Argentina, bringing agronomy and information systems together so every field is decided with agronomic judgment. Who we are and how we work."
		},
		title: "We are Rinde Plus",
		lead: "We combine agronomic knowledge and technology so every field is decided with data and with judgment.",
		bloques: [
			{
				titulo: "Who we are",
				texto: "A team from Alta Gracia, Córdoba, Argentina, that brings two worlds together: the agronomic knowledge of people who walk the field and the technology that carries it into every decision. We work at the same table, and it shows in every number in the platform."
			},
			{
				titulo: "What we do",
				texto: "Rinde Plus follows every field through the whole season: how much it can yield, how much water the soil holds, which rate pays off, what risks are coming and, at the close, where yield was lost. For growers, advisors and farm businesses."
			},
			{
				titulo: "How we do it",
				texto: "We bring together the soil, the weather, satellite imagery and the history of every field, and read them with agronomic judgment. The result arrives clearly: in the platform, in reports and in a WhatsApp alert you can reply to."
			}
		],
		idea: {
			kicker: "The idea",
			titulo: "Two neighboring fields can call for different decisions.",
			lead: "Rinde Plus exists to find that difference and explain it: soil, water in the profile, the history of each zone and the season’s weather, field by field."
		},
		equipo: {
			kicker: "Our team",
			titulo: "Agronomy and software, at the same table",
			bajada: "Every number in the platform is worked out together by people who know the field and people who build the software.",
			miembros: [
				{
					nombre: "Marcos Flesia",
					cargo: "CEO",
					profesion: "Agronomist",
					area: "agro"
				},
				{
					nombre: "Santiago Quesada",
					cargo: "CTO",
					profesion: "Information systems engineer",
					area: "sis"
				},
				{
					nombre: "Manuel Frías",
					profesion: "Information systems engineer",
					area: "sis"
				},
				{
					nombre: "Ángeles Sanz",
					profesion: "Agronomist",
					area: "agro"
				},
				{
					nombre: "Tomás Abrate",
					profesion: "Information systems engineer",
					area: "sis"
				}
			]
		},
		dosLotes: {
			aria: "Two neighboring fields with different zone maps and a different alert for each",
			a: {
				nombre: "Field 14",
				aviso: "Fertilizing the high zone pays off."
			},
			b: {
				nombre: "Field 15",
				aviso: "Water is limiting: fertilizer won’t pay."
			}
		},
		anatomia: {
			kicker: "How we think about every number",
			titulo: "Anatomy of an alert",
			bajada: "Every alert says what was measured, which criteria were used to read it and what to do. This one comes from the water balance, as it arrives on WhatsApp.",
			mensaje: {
				encabezado: "Water stress · Early alert",
				medido: "Available water 52.3% · VPD 1.2 kPa",
				criterio: "Threshold 60% · VPD max 1.7 · three days in a row",
				decision: "Apply if the forecast pushes VPD up.",
				lote: "Field 14 · low zone",
				hora: "7:02"
			},
			partes: [
				{
					titulo: "What was measured",
					texto: "Available water comes from the zone’s daily water balance; VPD, from temperature and humidity at the field’s location."
				},
				{
					titulo: "The criteria",
					texto: "The threshold depends on the crop and its growth stage. One day isn’t enough: the alert needs three days in a row."
				},
				{
					titulo: "The decision",
					texto: "The level says how serious it is and what to do. If data were missing, the alert would say so instead of making it up."
				}
			]
		},
		compromisos: {
			titulo: "Our commitments",
			items: [
				{
					titulo: "We don’t make up data.",
					texto: "A day without weather stays a gap, and a missing soil test is flagged. Better one number less than a false one."
				},
				{
					titulo: "We don’t use black boxes.",
					texto: "Every calculation follows a rule you can read and discuss with your advisor."
				},
				{
					titulo: "We don’t replace the agronomist.",
					texto: "We take the data gathering off their plate so they have more time in the field."
				},
				{
					titulo: "We recommend independently.",
					texto: "The recommendation comes from the field, not from a product. If the simulation shows a rate doesn’t pay, the platform says so."
				}
			]
		},
		lugar: {
			kicker: "Where we are",
			titulo: "Alta Gracia, Córdoba",
			texto: "In the heart of Argentina’s farm country, close to the fields we follow. Rinde Plus® is a brand of Conextion S.A.S.",
			direccion: "Concejal Lorusso 762, Alta Gracia, Córdoba, Argentina",
			mapa: "View on map"
		}
	},
	educacion: {
		meta: {
			title: "What’s behind every number · Rinde Plus",
			description: "Nine agronomy concepts and how they look in Rinde Plus: management zones, law of the minimum, plant available water, carryover, optimum rate, water balance, VPD, NDVI and yield gap."
		},
		kicker: "Learn",
		title: "What’s behind every number",
		lead: "The agronomic concepts behind every field decision, what they mean and how they look in Rinde Plus. In season order.",
		mapa: "The nine concepts",
		enPlataforma: "In Rinde Plus",
		momentos: [
			{
				id: "planificar",
				nombre: "Plan"
			},
			{
				id: "preparar",
				nombre: "Prepare the field"
			},
			{
				id: "fertilizar",
				nombre: "Fertilize"
			},
			{
				id: "acompanar",
				nombre: "Follow the crop"
			},
			{
				id: "cerrar",
				nombre: "Close and learn"
			}
		],
		probar: "Try it",
		comoSeLee: "How to read it",
		lecciones: [
			{
				id: "ambientes",
				momento: "planificar",
				termino: "Management zones",
				definicion: "Areas of a field that behave alike because of their soil, relief and history. One field can have high, medium and low zones that yield differently and call for different management.",
				lectura: "Before comparing numbers, check which zone each one comes from: a low yield in the low zone can be a good result.",
				plataforma: {
					donde: "Zones and trials",
					texto: "Each zone is drawn over the satellite image in its own color, and that color follows it across the platform: the field’s charts, indicators and tables are split by zone."
				},
				etiquetas: {
					alto: "High",
					medio: "Medium",
					bajo: "Low"
				}
			},
			{
				id: "ley-del-minimo",
				momento: "planificar",
				termino: "Law of the minimum",
				definicion: "Yield is limited by the scarcest nutrient, even when the others are plentiful. And water sits above them all: no nutrient takes yield beyond what the season’s water allows.",
				lectura: "Fertilizing a nutrient that isn’t limiting adds no yield. The one that matters is the shortest.",
				plataforma: {
					donde: "Yield gaps",
					texto: "It shows up as each zone’s base yield: what the soil gives without fertilizer, on a bar shaped like a grain silo. Below it, the nutrient that sets the ceiling, for example “Limited by nitrogen (N)”."
				},
				demo: {
					ejemplo: "Corn example",
					pista: "Tap a bar to fertilize that nutrient.",
					nutrientes: [
						"Nitrogen",
						"Phosphorus",
						"Potassium",
						"Calcium",
						"Magnesium",
						"Sulfur"
					],
					simbolos: [
						"N",
						"P",
						"K",
						"Ca",
						"Mg",
						"S"
					],
					techo: "Water ceiling",
					rinde: "Yield",
					limita: "Limited by",
					agua: "water",
					fertilizar: (n) => `Fertilize with ${n}`,
					reiniciar: "Start over"
				}
			},
			{
				id: "agua-util",
				momento: "preparar",
				termino: "Plant available water",
				definicion: "Soil water the crop can actually use. It goes from 0% at the wilting point, when the crop can no longer extract water, to 100% at field capacity, the most the soil can hold.",
				lectura: "0% doesn’t mean dry soil: it means water the crop can no longer use. What matters is how far it is from the crop’s threshold.",
				plataforma: {
					donde: "Water balance",
					texto: "A round gauge shows available water as a percentage, in green, yellow or red depending on how close the crop is to its stress threshold. The field dashboard shows it by zone, and the soil analysis layer by layer."
				},
				etiquetas: {
					pmp: "Wilting point",
					cc: "Field capacity",
					umbral: "Threshold",
					hoy: "Today"
				}
			},
			{
				id: "carry-over",
				momento: "preparar",
				termino: "Herbicide carryover",
				definicion: "The share of a herbicide that stays in the soil after application and can injure the next crop. It breaks down faster with heat and rain, and depends on the soil and the active ingredient.",
				lectura: "What counts is the residue on planting day, not on application day. If it is above the label limit at planting, you have to wait.",
				plataforma: {
					donde: "Herbicides",
					texto: "A curve shows how each herbicide’s residue drops over time, with today and the sowing date marked. Next to it, the waiting days and a color alert, from very low to very high, based on what the next crop tolerates."
				},
				etiquetas: {
					aplicacion: "Application",
					siembra: "Planting",
					limite: "Label limit",
					espera: "Waiting days"
				}
			},
			{
				id: "dosis-optima",
				momento: "fertilizar",
				termino: "Economic optimum rate",
				definicion: "Yield rises with rate, but each extra pound of fertilizer adds less than the one before. The economic optimum is where the last pound still pays for itself in grain, before maximum yield.",
				lectura: "Chasing maximum yield is rarely good business: the last pounds of fertilizer cost more than they return.",
				plataforma: {
					donde: "Response curves",
					texto: "Each applied rate shows up as a point against the yield it reached, by zone, with a trend line that shows where the response flattens. The fertilization economic analysis adds up the profit and return of each application."
				},
				etiquetas: {
					dosis: "Rate",
					rinde: "Yield",
					optima: "Economic optimum",
					maximo: "Maximum"
				}
			},
			{
				id: "balance-hidrico",
				momento: "acompanar",
				termino: "Water balance and critical period",
				definicion: "A daily account of soil water: it adds rain and irrigation and subtracts what the crop uses. Below the threshold, the crop suffers. The critical period is the stages when that shortage hurts yield the most.",
				lectura: "The same deficit weighs much more in the critical period. That’s when the next two weeks of forecast matter most.",
				plataforma: {
					donde: "Water balance",
					texto: "A daily chart from sowing follows available water against the stress threshold, with rain below it. The critical period is marked as a red band, and the platform counts the days until it starts."
				},
				etiquetas: {
					umbral: "Threshold",
					critico: "Critical period",
					hoy: "Today",
					pronostico: "Forecast"
				}
			},
			{
				id: "dpv",
				momento: "acompanar",
				termino: "Vapor pressure deficit",
				definicion: "VPD measures how dry the air is: the gap between the water vapor it could hold at that temperature and what it holds. High, the air pulls water from the crop; low, humid air favors fungi.",
				lectura: "A single day out of range the plant can handle. What weighs is several days in a row.",
				plataforma: {
					donde: "Water balance and season weather",
					texto: "A gauge in kPa tells whether VPD is fine, whether there is fungal risk or whether it is too high, and the season weather gives each day its status. High VPD days also come in the WhatsApp alert."
				},
				etiquetas: {
					alto: "Dry air",
					sano: "Healthy zone",
					bajo: "Fungal risk",
					dias: "Days"
				}
			},
			{
				id: "ndvi",
				momento: "acompanar",
				termino: "NDVI",
				definicion: "An index calculated from the red and near-infrared light the crop reflects, seen from the satellite. Higher means more green, active biomass.",
				lectura: "It’s for comparing: areas of the same field, or the same field on another date. Clouds and their shadows fool it.",
				plataforma: {
					donde: "Field maps",
					texto: "The satellite image is painted over the field on a color scale from 0 to 1, with the image date and the legend at hand. Hover to read the value at each point."
				},
				etiquetas: {
					bajo: "Low",
					alto: "High",
					pixel: "Each square: 10 × 10 m"
				}
			},
			{
				id: "brecha",
				momento: "cerrar",
				termino: "Yield potential and yield gap",
				definicion: "Potential is the ceiling set by the season’s water. The gap is what’s missing between that ceiling and what the field yields with soil nutrients, with fertilizer or at harvest.",
				lectura: "A large gap with plenty of water usually points to nutrients. If water is what limits, more fertilizer won’t close it.",
				plataforma: {
					donde: "Yield gaps",
					texto: "A chart by zone puts base yield, fertilized yield, potential and harvested yield side by side. The distance to the potential is the gap: the original one and what is left after fertilizing."
				},
				etiquetas: {
					potencial: "Potential",
					fertilizando: "Fertilized",
					base: "Base",
					cosechado: "Harvested",
					brecha: "Gap"
				}
			}
		],
		fuentes: {
			titulo: "Where the information comes from",
			corto: "Sources",
			bajada: "Every Rinde Plus calculation rests on established agronomy literature, and the team adjusts and reviews it with data from real fields.",
			propio: "How we adjust it",
			propios: [
				{
					titulo: "Models from the agronomy team",
					texto: "Herbicide carryover, the crop coefficients of the water balance and nutrient requirements are calibrated with our own spreadsheets, built from product labels and field experience."
				},
				{
					titulo: "Reviews with real fields",
					texto: "Calculations are reviewed regularly with field data from different fields and zones, and adjusted when what is measured does not match what is estimated."
				},
				{
					titulo: "Each field’s own trials",
					texto: "Response curves are built from the strips and zones each grower loads, so the rate is read with data from their own field."
				}
			],
			terceros: "Literature",
			ver: "View",
			datos: "Data",
			datosTexto: "Our own reference soil data, with GeoINTA, IDECOR and SoilGrids, adjusted with each field’s soil test. Weather from several selected providers. Sentinel-2 imagery: contains modified Copernicus Sentinel data.",
			proximamente: {
				etiqueta: "Coming soon",
				titulo: "All our sources, in one place",
				texto: "We will bring together in one place our technical work and every source Rinde Plus is built on, so anyone can look them up and review them."
			}
		}
	}
};
//#endregion
//#region src/i18n/locales/producto.en.js
var producto$1 = {
	ia: {
		meta: {
			title: "Rinde Plus in your AI · Claude, ChatGPT and Gemini",
			description: "With the Rinde Plus MCP connector, Claude, ChatGPT and Gemini check each field’s alerts, weather and seasons, and with permission log rain, applications and scouting."
		},
		kicker: "Rinde Plus in your AI",
		titulo: "Your fields, in the conversation with your AI",
		lead: "Rinde Plus connects with Claude, ChatGPT and Gemini. The AI checks each field’s data to answer, and with permission logs what happens in the field: no switching screens, same account.",
		ctaConectar: "How to connect it",
		ctaHablar: "Ask the team",
		secciones: {
			que: "What it is",
			ejemplos: "Examples",
			puede: "What it can do",
			conectar: "How to connect it",
			seguridad: "Security"
		},
		que: {
			titulo: "One connector, the AI you already use",
			parrafos: ["MCP (Model Context Protocol) is the open standard an AI uses to connect with other tools. Rinde Plus has its own connector: an address added once in the AI you already use.", "From there the AI stops answering with internet averages and talks about your own fields: which fields have alerts, how much it rained on each one, what stage the crop is in or what carryover risk a herbicide carries."],
			clientes: "Works with"
		},
		ejemplos: {
			titulo: "Questions you can already ask",
			bajada: "For each question, the AI picks what to check in Rinde Plus and answers with the account’s data.",
			items: [
				{
					pregunta: "Which fields have critical alerts today?",
					usa: "Alerts"
				},
				{
					pregunta: "How much did it rain on Field 14 over the last 15 days, and what does the forecast say?",
					usa: "Weather"
				},
				{
					pregunta: "A summary of the soybean seasons at La Esperanza, to send to the grower.",
					usa: "Fields and seasons"
				},
				{
					pregunta: "Can I plant corn on Field 9 with the herbicide applied in June?",
					usa: "Carryover"
				},
				{
					pregunta: "Log yesterday’s 23 mm of rain on the fields of the Santa Rosa farm.",
					usa: "Rain logging"
				},
				{
					pregunta: "With this lab report, load the soil test for Field 3.",
					usa: "Soil test"
				}
			]
		},
		puede: {
			titulo: "What it can do",
			consultar: {
				titulo: "Check",
				texto: "Always available.",
				items: [
					"Fields and seasons: crop, variety, planting date, stage and yield",
					"Alerts for all fields or for one, with severity and zones",
					"Weather: 15 days of rain and temperature and a 15-day forecast",
					"Herbicide carryover risk by zone and active ingredient",
					"The Rinde Plus documentation, to explain alerts and calculations"
				]
			},
			cargar: {
				titulo: "Log and change data",
				texto: "Only if enabled when connecting, and with confirmation.",
				items: [
					"Rain and irrigation",
					"Applications and scouting",
					"Harvested yield and season data",
					"Soil tests, also from the lab report",
					"Which fields alerts come from, and the assistant’s preferences"
				]
			}
		},
		conectar: {
			titulo: "How to connect it",
			bajada: "Three steps, one time only. Available to any user with an active plan.",
			url: "https://mcp.rindeplus.com",
			copiar: "Copy",
			copiado: "Copied",
			pasos: [
				{
					titulo: "Copy the address",
					texto: "It’s the same for every AI."
				},
				{
					titulo: "Add it as a connector",
					texto: "In the AI’s settings, as a custom connector or remote MCP server."
				},
				{
					titulo: "Sign in with Rinde Plus",
					texto: "The Rinde Plus sign-in opens: that’s where you choose whether the AI only checks data or also logs it."
				}
			],
			clientes: [
				{
					nombre: "Claude",
					texto: "On claude.ai or Claude Desktop: Settings → Connectors → Add custom connector."
				},
				{
					nombre: "ChatGPT",
					texto: "With developer mode on: Settings → Apps & Connectors → Create."
				},
				{
					nombre: "Gemini",
					texto: "In Gemini Enterprise or Gemini CLI, as a remote MCP server."
				}
			],
			tutoriales: "In the platform, under Tutorials, there is a step-by-step video for each one."
		},
		seguridad: {
			titulo: "Security and control",
			items: [
				{
					titulo: "No password sharing",
					texto: "The connection uses OAuth: you sign in to Rinde Plus and the AI gets a permission, never the password."
				},
				{
					titulo: "Check, or also log",
					texto: "Checking is always included; logging and changing data is a separate checkbox when connecting."
				},
				{
					titulo: "Every entry is confirmed",
					texto: "Before writing, the AI shows what it is about to log; it is saved only once confirmed."
				},
				{
					titulo: "The same permissions as the web",
					texto: "The AI sees only the user’s fields and does only what their role allows in the platform."
				},
				{
					titulo: "Connections expire",
					texto: "Each connection lasts 30 days; after that, you sign in again."
				}
			]
		}
	},
	herramientas: {
		meta: {
			title: "Tools · Rinde Plus",
			description: "Weather, water balance, soil, management zones, scouting, fertilization, margin, alerts and reports: everything Rinde Plus tracks on each field."
		},
		kicker: "Tools",
		titulo: "Everything Rinde Plus tracks on each field",
		lead: "Each tool reads the field with its management zones, its soil and its weather, and all of them share the same data: what is loaded once works everywhere.",
		grupos: [
			{
				id: "clima-agua",
				titulo: "Weather and water",
				resumen: "Rain, temperature, available water and irrigation for each field.",
				items: [
					{
						icono: "clima",
						titulo: "Season weather",
						texto: "Rain, temperature and humidity at the field’s location, with the forecast for the coming days."
					},
					{
						icono: "agua",
						titulo: "Water balance",
						texto: "Plant available water in the profile, day by day and by zone, with the source of each value."
					},
					{
						icono: "riego",
						titulo: "Irrigation",
						texto: "How much water is needed to reach the target yield, and a record of each irrigation."
					},
					{
						icono: "calor",
						titulo: "Heat and VPD",
						texto: "Vapor pressure deficit with its own range for each crop stage."
					}
				]
			},
			{
				id: "suelo",
				titulo: "Soil",
				resumen: "Analyses, connected labs, amendments and carry-over.",
				items: [
					{
						icono: "suelo",
						titulo: "Soil tests",
						texto: "Chemistry, texture, available water, compaction and bulk density, interpreted with the ranges of the lab’s method."
					},
					{
						icono: "laboratorio",
						titulo: "Connected labs",
						texto: "The lab loads its results straight into the account’s spreadsheet, with a record of every change."
					},
					{
						icono: "enmienda",
						titulo: "Amendments",
						texto: "What to correct in the soil and how much, by zone."
					},
					{
						icono: "herbicida",
						titulo: "Herbicide carryover",
						texto: "Which crop can be planted after each application, by zone and active ingredient."
					}
				]
			},
			{
				id: "cultivo",
				titulo: "Crop and crop health",
				resumen: "Zones, maps, scouting and adverse events.",
				items: [
					{
						icono: "ambientes",
						titulo: "Zones and trials",
						texto: "The field split into management zones, with each grower’s trial strips."
					},
					{
						icono: "satelite",
						titulo: "Maps and imagery",
						texto: "Sentinel-2 satellite indices and the field’s maps in a single view."
					},
					{
						icono: "monitoreo",
						titulo: "Scouting",
						texto: "Field visits with their location; the scout’s visits are held for review."
					},
					{
						icono: "adversidad",
						titulo: "Adverse events",
						texto: "Hail, frost or pests, with photos, videos and satellite imagery."
					},
					{
						icono: "vigia",
						titulo: "Crop stress",
						texto: "VIG IA stress index to decide when a biological input is worth applying."
					}
				]
			},
			{
				id: "nutricion-margen",
				titulo: "Nutrition and margin",
				resumen: "Rates, response curves, yield gaps and margin.",
				items: [
					{
						icono: "dosis",
						titulo: "Fertilization",
						texto: "The economic optimum rate by zone, with the field’s prices."
					},
					{
						icono: "curva",
						titulo: "Response curves",
						texto: "How much yield each pound of nutrient returns, with trials from the grower’s own farm."
					},
					{
						icono: "brecha",
						titulo: "Yield gaps",
						texto: "Base, potential, fertilized and harvested yield: where yield was lost."
					},
					{
						icono: "margen",
						titulo: "Economic analysis",
						texto: "The margin of the field and of each zone before deciding."
					}
				]
			},
			{
				id: "avisos",
				titulo: "Alerts and reports",
				resumen: "WhatsApp alerts, PDF reports and AI.",
				items: [
					{
						icono: "alerta",
						titulo: "Alerts",
						texto: "Water, heat, disease and crop injury alerts, with their severity and the field’s zones."
					},
					{
						icono: "whatsapp",
						titulo: "WhatsApp assistant",
						texto: "A daily notice you can reply to, and logging of rain, irrigation and scouting from the chat."
					},
					{
						icono: "informe",
						titulo: "PDF reports",
						texto: "Field, fertilization, water and crop health reports, ready to share."
					},
					{
						icono: "ia",
						titulo: "Rinde Plus in your AI",
						texto: "The same data in Claude, ChatGPT and Gemini.",
						pagina: "ia"
					}
				]
			}
		],
		verMas: "Learn more"
	},
	guia: {
		meta: {
			title: "Using the platform · Rinde Plus",
			description: "Getting started with Rinde Plus: sign in, load fields and soil, follow the season, get alerts and share reports."
		},
		kicker: "Using the platform",
		titulo: "Getting started with Rinde Plus",
		lead: "From the first upload to the first alert, in the order the platform is used.",
		secciones: {
			pasos: "Getting started",
			ayuda: "Tutorials and help"
		},
		pasosTitulo: "Getting started",
		pasosBajada: "Six steps, from the first upload to the first alert.",
		pasos: [
			{
				titulo: "Sign in",
				texto: "At cloud.rindeplus.com, with the user created by the account administrator. On a phone it installs as an app.",
				enlace: "instalar"
			},
			{
				titulo: "Load farms and fields",
				texto: "Companies, farms, fields and seasons from the admin panel, one by one or with bulk boundary upload."
			},
			{
				titulo: "Add the soil",
				texto: "Soil tests are entered in a spreadsheet, imported from the lab’s file or loaded by the lab itself."
			},
			{
				titulo: "Follow each field",
				texto: "The field screen brings together the season’s weather, available water, zones, scouting, applications and alerts."
			},
			{
				titulo: "Get the alerts",
				texto: "Each user chooses which companies and fields send them WhatsApp alerts. The alert can be replied to."
			},
			{
				titulo: "Share and ask",
				texto: "PDF reports ready to send and, once connected, the same queries from Claude, ChatGPT or Gemini.",
				enlace: "ia"
			}
		],
		tutoriales: {
			titulo: "Video tutorials",
			texto: "Inside the platform, the Tutorials button opens short videos for each screen, with search and a link to share each one.",
			ingresar: "Log in to the platform"
		},
		ayuda: {
			titulo: "If something doesn’t work",
			texto: "The team answers on WhatsApp, with someone who knows the platform and the field.",
			cta: "Message the team"
		}
	},
	novedades: {
		meta: {
			title: "What’s new · Rinde Plus",
			description: "The latest additions to the Rinde Plus platform, newest first."
		},
		kicker: "What’s new",
		titulo: "The latest in Rinde Plus",
		lead: "What has been added to the platform, newest first.",
		entradas: [
			{
				fecha: "2026-12-02",
				tipo: "nuevo",
				area: "Rinde Plus in your AI",
				titulo: "Soil tests, straight from the lab report",
				texto: "Hand the lab report to the AI and it loads the field’s soil test: first it asks for anything missing and shows a preview. The upload can be undone.",
				pagina: "ia"
			},
			{
				fecha: "2026-12-02",
				tipo: "nuevo",
				area: "Account",
				titulo: "Linked accounts",
				texto: "Anyone who works for several accounts links them from their profile and switches between them from the header, with a single sign-in."
			},
			{
				fecha: "2026-12-01",
				tipo: "mejora",
				area: "Adverse events",
				titulo: "Photos, videos and satellite imagery for each adverse event",
				texto: "Each adverse event carries its photos, screenshots, videos, documents or satellite images, stored privately."
			},
			{
				fecha: "2026-11-30",
				tipo: "nuevo",
				area: "Soil",
				titulo: "Lab user",
				texto: "Each account can give its lab its own user to load soil tests straight into the account’s spreadsheets, with a record of every change.",
				pagina: "herramientas"
			},
			{
				fecha: "2026-11-30",
				tipo: "mejora",
				area: "Alerts",
				titulo: "Choose which fields send alerts",
				texto: "Each user turns WhatsApp alerts on or off by company, farm or field, also by asking the assistant or the AI."
			},
			{
				fecha: "2026-11-30",
				tipo: "mejora",
				area: "Scouting",
				titulo: "Scouting with review",
				texto: "The scout’s visits stay pending until the person in charge reviews them, and the home screen filters fields with visits to review."
			},
			{
				fecha: "2026-11-26",
				tipo: "nuevo",
				area: "Cover crops",
				titulo: "Termination alerts on WhatsApp",
				texto: "The assistant flags when it is time to terminate the cover crop, asks whether it was done and records it."
			},
			{
				fecha: "2026-11-26",
				tipo: "mejora",
				area: "Weather",
				titulo: "VPD with a range by stage",
				texto: "Vapor pressure deficit is calculated for the full day, and each crop stage has its own range."
			}
		],
		tipos: {
			nuevo: "New",
			mejora: "Improved"
		},
		ver: "Learn more"
	}
};
//#endregion
//#region src/i18n/locales/ui.en.js
var ui_en_default = {
	ui: {
		ventana: "cloud.rindeplus.com",
		momentos: {
			planificar: "Zones and trials",
			preparar: "Herbicides",
			fertilizar: "Response curves",
			acompanar: "Season weather",
			cerrar: "Yield gaps"
		},
		agua: {
			titulo: "Water balance",
			etiqueta: "Available water",
			estado: "Alert",
			ambientes: "Available water by zone",
			zonas: [
				{
					nombre: "High",
					valor: 62,
					nivel: "ok"
				},
				{
					nombre: "Medium",
					valor: 48,
					nivel: "alerta"
				},
				{
					nombre: "Low",
					valor: 31,
					nivel: "critico"
				}
			],
			pie: "12 days until the Critical Period starts"
		},
		alertas: {
			titulo: "Alerts",
			accion: "Recommended action:",
			items: [
				{
					nivel: "critico",
					rotulo: "Critical",
					titulo: "Severe water stress",
					lote: "Field 14 · La Esperanza",
					texto: "consider irrigating the low zone.",
					seccion: "Water balance"
				},
				{
					nivel: "alerta",
					rotulo: "Alert",
					titulo: "Critical period ahead",
					lote: "Field 9 · San Carlos",
					texto: "check available water before flowering.",
					seccion: "Cycle"
				},
				{
					nivel: "info",
					rotulo: "Info",
					titulo: "Carry-over risk",
					lote: "Field 3 · Santa Rosa",
					texto: "Atrazine, next crop corn.",
					seccion: "Herbicides"
				}
			]
		},
		whatsapp: {
			contacto: "Rinde Plus",
			hora: "7:02",
			saludo: "Hi 👋 Here is the current status of your fields:",
			campo: "At *San Carlos*:",
			lineas: [
				"42.5 mm expected in 14 days",
				"Maximum temperature: 33 °C on 11/12",
				"High VPD: from 11/10 to 11/12"
			],
			cierre: "You have water stress and carry-over alerts in 3 fields. Want to know more?",
			boton: "See details",
			respuesta: "See details",
			detalle: {
				titulo: "*Alerts by field*",
				lote: "_Field 14_ · La Esperanza (Soybean)",
				lineas: ["Water stress: available water 31 % (threshold 50 %)", "Carry-over risk: Atrazine, next crop corn"],
				hora: "7:03"
			}
		},
		mapa: {
			titulo: "Field maps",
			capa: "NDVI",
			fecha: "Nov 28",
			escala: ["Absolute", "Relative"],
			bajo: "Low",
			alto: "High"
		},
		suelo: {
			titulo: "Soil analysis",
			muestra: "Field 14 · 0–20 cm",
			filas: [
				{
					rotulo: "Organic matter",
					valor: "2.8 %",
					nivel: "alerta",
					estado: "Medium"
				},
				{
					rotulo: "Phosphorus (Bray)",
					valor: "9 ppm",
					nivel: "critico",
					estado: "Low"
				},
				{
					rotulo: "pH",
					valor: "6.1",
					nivel: "ok",
					estado: "Adequate"
				},
				{
					rotulo: "Nitrates",
					valor: "14 ppm",
					nivel: "alerta",
					estado: "Medium"
				}
			]
		},
		clima: {
			titulo: "Weather",
			lluvia: "Rain",
			dias: [
				{
					dia: "Today",
					cielo: "sol",
					max: 31,
					min: 17,
					mm: 0
				},
				{
					dia: "Thu",
					cielo: "nubes-sol",
					max: 29,
					min: 16,
					mm: 0
				},
				{
					dia: "Fri",
					cielo: "lluvia",
					max: 24,
					min: 15,
					mm: 18
				},
				{
					dia: "Sat",
					cielo: "lluvia",
					max: 22,
					min: 13,
					mm: 12
				},
				{
					dia: "Sun",
					cielo: "nubes",
					max: 25,
					min: 12,
					mm: 0
				},
				{
					dia: "Mon",
					cielo: "sol",
					max: 28,
					min: 14,
					mm: 0
				}
			]
		},
		fert: {
			titulo: "Fertilization economics",
			resumen: "Field summary",
			filas: [
				{
					rotulo: "Estimated response",
					valor: "0.8 t/ha"
				},
				{
					rotulo: "Extra income",
					valor: "USD 152/ha"
				},
				{
					rotulo: "Cost",
					valor: "USD 96/ha"
				}
			],
			ganancia: {
				rotulo: "Estimated profit",
				valor: "USD 56/ha"
			}
		},
		lote: {
			nombre: "Field 14",
			detalle: "La Esperanza · Soybean · 86 ha",
			ambiente: "High zone",
			rinde: "4,200 kg/ha potential"
		},
		tablero: {
			titulo: "Fields",
			resumen: "12 fields · 3 with alerts",
			filas: [
				{
					lote: "Field 14",
					cultivo: "Soybean",
					nivel: "critico",
					agua: 31
				},
				{
					lote: "Field 9",
					cultivo: "Corn",
					nivel: "alerta",
					agua: 48
				},
				{
					lote: "Field 3",
					cultivo: "Soybean",
					nivel: "ok",
					agua: 66
				},
				{
					lote: "Field 7",
					cultivo: "Sunflower",
					nivel: "ok",
					agua: 71
				}
			]
		}
	},
	mosaico: {
		titulo: "The whole field, in one place",
		bajada: "Weather, soil, maps and margin brought together for each field. This is how some of the tools look.",
		cta: "See all tools",
		tarjetas: {
			agua: {
				rotulo: "Water balance",
				texto: "Available water for each field and each zone, against its stage threshold."
			},
			whatsapp: {
				rotulo: "WhatsApp alert",
				texto: "A daily summary of the fields, which can be answered to ask for details."
			},
			alertas: {
				rotulo: "Alerts",
				texto: "Which field needs attention today and what to do."
			},
			mapa: {
				rotulo: "Field maps",
				texto: "Satellite indices and zones in the same view."
			},
			clima: {
				rotulo: "Weather",
				texto: "Rain, temperature and forecast at the field location."
			},
			fert: {
				rotulo: "Economic analysis",
				texto: "Whether the rate pays off, with the prices loaded for the field."
			}
		}
	}
};
//#endregion
//#region src/i18n/locales/en.jsx
var paginas$2 = {
	...paginas$3,
	...producto$1
};
var APP$1 = /* @__PURE__ */ jsx("a", {
	className: "rp-install__link",
	href: APP_URL,
	children: "cloud.rindeplus.com"
});
var en = {
	...ui_en_default,
	paginas: paginas$2,
	meta: {
		title: "Rinde Plus · Agronomic intelligence for every field",
		description: "Rinde Plus brings together the weather, soil, management zones and history of every field and turns them into decisions: what to do, when, and whether it pays."
	},
	whatsapp: {
		message: "Hi, I'd like more information about Rinde Plus",
		cta: "Let's talk on WhatsApp"
	},
	header: {
		openMenu: "Open menu",
		nav: {
			producto: "Product",
			herramientas: "Tools",
			recursos: "Resources",
			about: "About",
			contact: "Contact"
		},
		paneles: {
			producto: {
				inicio: {
					titulo: "Home page",
					items: {
						impacto: {
							titulo: "Impact",
							texto: "Hectares, grain and carbon from the latest season."
						},
						campania: {
							titulo: "How it follows the season",
							texto: "From plan to close, in five moments."
						},
						beneficios: {
							titulo: "Why Rinde Plus",
							texto: "The field, not the average, with independent recommendations."
						}
					}
				},
				ia: {
					titulo: "Rinde Plus in your AI",
					texto: "Your fields in Claude, ChatGPT and Gemini, with an MCP connector.",
					cta: "See how it works"
				}
			},
			herramientas: { ver: "All tools" },
			recursos: {
				guia: {
					titulo: "Using the platform",
					instalar: "The app on your phone"
				},
				educacion: { titulo: "Learn" }
			},
			contacto: {
				oficina: "Office",
				copiar: "Copy the email",
				copiado: "Copied",
				escribir: "Write an email"
			}
		},
		subnav: "Sections on this page",
		secciones: {
			impacto: "Impact",
			funcionalidades: "Platform",
			herramientas: "Tools",
			beneficios: "Benefits",
			instalar: "App",
			contacto: "Contact"
		},
		themeDark: "Dark mode",
		themeLight: "Light mode",
		themeSwitchAria: "Switch between light and dark mode",
		toLight: "Switch to light mode",
		toDark: "Switch to dark mode",
		login: "Log in",
		loginLong: "Log in to the platform",
		language: "Language",
		logoAlt: "Rinde Plus"
	},
	destacados: {
		titulo: "Highlights",
		items: [{
			id: "ia",
			pagina: "ia",
			kicker: "Rinde Plus in your AI",
			titulo: "Your fields, in the conversation with your AI",
			texto: "With the Rinde Plus MCP connector, the AI you already use every day checks each field’s alerts, weather and seasons, and with permission logs rain, applications or scouting. Always with the account’s data, never with internet averages.",
			puntos: [
				"Claude, ChatGPT and Gemini",
				"Checks and logs, with confirmation",
				"Sign in with your Rinde Plus account"
			],
			cta: "See how it works",
			visual: "chat"
		}]
	},
	chatIa: {
		aria: "Sample conversation with an AI connected to Rinde Plus",
		pregunta: "Which fields have a water stress alert this week?",
		herramienta: "Checked Rinde Plus",
		respuesta: "Two fields at La Esperanza are on alert:",
		lotes: [{
			nombre: "Field 14 (soybean)",
			texto: "available water at 48%, below the stage threshold."
		}, {
			nombre: "Field 9 (corn)",
			texto: "55%, close to the threshold."
		}],
		cierre: "The forecast shows no rain until Thursday. Should I log irrigation for Field 14?",
		composer: "Reply…",
		enviar: "Send"
	},
	hero: {
		titleA: "Agronomic intelligence",
		titleB: "for every field",
		subtitle: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Rinde Plus brings together the weather, soil, management zones and history of every field and turns them into ",
			/* @__PURE__ */ jsx("strong", { children: "decisions" }),
			": what to do, when, and whether it pays."
		] }),
		ctaTalk: "Let's talk about your fields",
		ctaCampaign: "See the platform",
		mapAria: "A field drawn with its vigor map by management zone, crop rows and contour lines",
		avisos: {
			planificar: {
				titulo: "Planning",
				texto: "Potential yield by zone, ready."
			},
			preparar: {
				titulo: "Soil",
				texto: "Soil test interpreted."
			},
			fertilizar: {
				titulo: "Fertilization",
				texto: "Economic optimum rate by zone."
			},
			sequia: {
				titulo: "Water alert",
				texto: "Irrigation needed to reach the target yield."
			},
			calor: {
				titulo: "Heat alert",
				texto: "Heat stress expected in the coming days."
			},
			lluvia: {
				titulo: "Disease alert",
				texto: "Fungal disease risk after the rain."
			},
			cerrar: {
				titulo: "Season close",
				texto: "Yield gap by zone, calculated."
			}
		}
	},
	trusted: { title: "Trusted by" },
	impacto: {
		title: "More grain and more CO₂ capture",
		subtitle: (d) => `Figures from the ${d.campana} season across the fields Rinde Plus follows.`,
		indicadores: {
			hectareas: (d) => `monitored in the latest season (${d.campana})`,
			grano: () => "of extra grain from yield gap management",
			carbono: () => "of extra CO₂ that stays in the soil",
			suelo: () => "soil tests interpreted"
		},
		pista: "Figures with an arrow open the breakdown by crop",
		cerrar: "Close breakdown",
		cultivos: {
			maiz: "Corn",
			soja: "Soybean",
			trigo: "Wheat",
			girasol: "Sunflower",
			otros: "Other crops"
		},
		total: "Total",
		tablas: {
			hectareas: {
				titulo: (d) => `Hectares by crop, ${d.campana} season`,
				columnas: [
					"Crop",
					"Hectares",
					"Share",
					"Average yield (kg/ha)"
				]
			},
			grano: {
				titulo: (d) => `Extra grain by crop, ${d.campana} season`,
				columnas: [
					"Crop",
					"Extra kg/ha",
					"Extra grain"
				]
			},
			carbono: {
				titulo: (d) => `Extra carbon by crop (t CO₂), ${d.campana} season`,
				columnas: [
					"Crop",
					"Fixed",
					"Returns to soil",
					"Stays stable"
				]
			},
			suelo: {
				titulo: (d) => `Soil tests by crop, ${d.campana} season`,
				columnas: [
					"Crop",
					"Soil tests",
					"Share"
				]
			}
		},
		pie: { linea: (d) => `+${d.historia} ha of production data over ${d.campanas} seasons (${d.desde} to ${d.hasta})` }
	},
	fx: {
		title: "What Rinde Plus does",
		subtitle: "One tool that follows every field through the whole season, from plan to close.",
		momentos: "Moments of the season",
		siguiente: "Next",
		anterior: "Previous",
		volverInicio: "Back to the start",
		charts: {
			zones: [
				"High",
				"Mid",
				"Low"
			],
			potentialCaption: "Base and potential yield by zone",
			residueCaption: "Residue and crop injury risk",
			doseCaption: "Economic optimum rate",
			today: "Today",
			forecastCaption: "Field weather and forecast",
			fourYields: [
				"Potential",
				"Fertilized",
				"Harvested",
				"Base"
			],
			gapCaption: "Yield gap"
		},
		panels: {
			planificar: {
				tag: "Plan",
				name: "The yield each field can reach",
				description: "How much each management zone can yield, based on its soil, its own soil test and the season’s water.",
				bullets: [
					"Reference soil and own soil analysis",
					"Irrigation needed for the target yield",
					"Base and potential yield for each zone"
				]
			},
			preparar: {
				tag: "Prepare the field",
				name: "Soil water and herbicide residue",
				description: "Cover crop water use against a fallow, and how much herbicide remains based on rain, irrigation and date.",
				bullets: [
					"Phytotoxicity alert for the next crop",
					"Last season’s applications included",
					"Soil analysis and amendment plan"
				]
			},
			fertilizar: {
				tag: "Fertilize",
				name: "The rate that pays",
				description: "Simulation by product and rate with the nutrient balance, the response curve and the prices set for the field.",
				bullets: [
					"Economic optimum dose per field",
					"Fertilized yield, capped at potential",
					"Gross margin per field and zone"
				]
			},
			acompanar: {
				tag: "Follow the crop",
				name: "Notices on what is coming for each field",
				description: "Field-level weather and forecast, and field scouting with catalogs of weeds, pests and diseases.",
				bullets: [
					"Heat stress and disease alerts",
					"Recommendations that go to the spray plan",
					"Daily WhatsApp notices that can be answered"
				]
			},
			cerrar: {
				tag: "Close and learn",
				name: "Where yield was lost",
				description: "What each field could have yielded against what was harvested, and the plan against what was done, in yield and in margin.",
				bullets: [
					"Yield gap per field and zone",
					"Analysis map across fields and seasons",
					"Consolidated view per company"
				]
			}
		}
	},
	benefits: {
		aria: "Why Rinde Plus",
		roledesc: "carousel",
		slideRoledesc: "slide",
		slideLabel: (i, n) => `${i} of ${n}`,
		prev: "Previous point",
		next: "Next point",
		dotLabel: (i, title) => `Point ${i}: ${title}`,
		items: [
			{
				title: "Your field, not the average",
				copy: "Every decision starts from that field’s weather, soil and history, not from what is typical for the area.",
				detail: "Drawn on satellite imagery with its management zones. Two neighboring fields can call for different decisions."
			},
			{
				title: "More fields, no less detail",
				copy: "Weather, soil, zones, scouting and history already combined in one place, with no spreadsheets to build.",
				detail: "The time that went into gathering data goes back to walking the fields and deciding."
			},
			{
				title: "What to do and when",
				copy: "Not just seeing the field on a map: knowing what is worth doing and when.",
				detail: "Weather, disease and crop injury alerts, and a daily WhatsApp notice you can reply to."
			},
			{
				title: "Independent",
				copy: "Rinde Plus does not sell inputs: sometimes the best decision is not to apply.",
				detail: "Before applying, a simulation with the field’s prices shows whether the rate pays off."
			}
		]
	},
	cta: {
		title: "Let's talk about your fields",
		vision: "Our vision: every field decided with agronomic judgment, not only those of growers who can afford a technical team.",
		button: "Let's talk on WhatsApp",
		hint: "No forms · the team replies within 24 h"
	},
	install: {
		titleA: "Rinde Plus on your phone,",
		titleB: "just like an app",
		subtitle: "Install it from the browser in four steps, no app store needed.",
		ios: {
			name: "iPhone",
			steps: [
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Open ",
					APP$1,
					" in ",
					/* @__PURE__ */ jsx("strong", { children: "Safari" }),
					"."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Tap ",
					/* @__PURE__ */ jsx("strong", { children: "Share" }),
					" ",
					/* @__PURE__ */ jsx(LuShare, {
						className: "rp-install__inline-icon",
						"aria-hidden": "true"
					}),
					" in the bottom bar."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Choose ",
					/* @__PURE__ */ jsx("strong", { children: "Add to Home Screen" }),
					"."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Tap ",
					/* @__PURE__ */ jsx("strong", { children: "Add" }),
					" to confirm."
				] })
			]
		},
		android: {
			name: "Android",
			steps: [
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Open ",
					APP$1,
					" in ",
					/* @__PURE__ */ jsx("strong", { children: "Chrome" }),
					"."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Tap the ",
					/* @__PURE__ */ jsx("strong", { children: "⋮" }),
					" menu at the top right."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Choose ",
					/* @__PURE__ */ jsx("strong", { children: "Install app" }),
					" or ",
					/* @__PURE__ */ jsx("strong", { children: "Add to Home screen" }),
					"."
				] }),
				/* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Tap ",
					/* @__PURE__ */ jsx("strong", { children: "Install" }),
					" to confirm."
				] })
			]
		}
	},
	credits: {
		lead: "Photos",
		via: "via Wikimedia Commons",
		photos: [
			"Pampas fields from the air, Murray Foubister",
			"Soybean field in Argentina, Alfonso",
			"Pampas sunflower, Emilio Küffer",
			"Soybean harvest, Clasonsf"
		]
	},
	footer: {
		email: "Email",
		emailAria: "Send an email to inforindeplus@gmail.com",
		instagram: "Instagram",
		instagramAria: "Open Rinde Plus on Instagram",
		whatsapp: "WhatsApp",
		whatsappAria: "Open WhatsApp chat",
		officeAria: "See location on Google Maps",
		rights: "All rights reserved.",
		made: "Built with data and agronomic judgment",
		legalNav: "Legal information",
		privacy: "Privacy policy"
	}
};
//#endregion
//#region src/i18n/locales/paginas.pt.js
var paginas$1 = {
	nosotros: {
		meta: {
			title: "Sobre nós · Rinde Plus",
			description: "A Rinde Plus é uma empresa de Alta Gracia, Córdoba, Argentina, que junta agronomia e sistemas de informação para que cada talhão seja decidido com critério agronômico. Quem somos e como trabalhamos."
		},
		title: "Somos a Rinde Plus",
		lead: "Unimos conhecimento agronômico e tecnologia para que cada talhão seja decidido com dados e com critério.",
		bloques: [
			{
				titulo: "Quem somos",
				texto: "Uma equipe de Alta Gracia, Córdoba, Argentina, que junta dois mundos: o saber agronômico de quem percorre o talhão e a tecnologia que o leva a cada decisão. Trabalhamos na mesma mesa, e isso aparece em cada número da plataforma."
			},
			{
				titulo: "O que fazemos",
				texto: "A Rinde Plus acompanha cada talhão durante toda a safra: quanto pode produzir, quanta água o solo tem, que dose se paga, que riscos vêm e, no fechamento, onde se perdeu produtividade. Para produtores, consultores e empresas do setor."
			},
			{
				titulo: "Como fazemos",
				texto: "Juntamos o solo, o clima, as imagens de satélite e o histórico de cada talhão, e os lemos com critério agronômico. O resultado chega claro: na plataforma, em relatórios e num aviso pelo WhatsApp que pode ser respondido."
			}
		],
		idea: {
			kicker: "A ideia",
			titulo: "Dois talhões vizinhos podem pedir decisões diferentes.",
			lead: "A Rinde Plus existe para encontrar essa diferença e explicá-la: o solo, a água do perfil, o histórico de cada ambiente e o clima da safra, talhão por talhão."
		},
		equipo: {
			kicker: "Nossa equipe",
			titulo: "Agronomia e software, na mesma mesa",
			bajada: "Cada número da plataforma é pensado em conjunto por quem conhece o campo e por quem constrói o software.",
			miembros: [
				{
					nombre: "Marcos Flesia",
					cargo: "CEO",
					profesion: "Engenheiro agrônomo",
					area: "agro"
				},
				{
					nombre: "Santiago Quesada",
					cargo: "CTO",
					profesion: "Engenheiro de sistemas de informação",
					area: "sis"
				},
				{
					nombre: "Manuel Frías",
					profesion: "Engenheiro de sistemas de informação",
					area: "sis"
				},
				{
					nombre: "Ángeles Sanz",
					profesion: "Engenheira agrônoma",
					area: "agro"
				},
				{
					nombre: "Tomás Abrate",
					profesion: "Engenheiro de sistemas de informação",
					area: "sis"
				}
			]
		},
		dosLotes: {
			aria: "Dois talhões vizinhos com mapas de ambientes diferentes e um aviso diferente para cada um",
			a: {
				nombre: "Talhão 14",
				aviso: "Vale a pena adubar o ambiente alto."
			},
			b: {
				nombre: "Talhão 15",
				aviso: "A água limita: adubar não se paga."
			}
		},
		anatomia: {
			kicker: "Como pensamos cada número",
			titulo: "Anatomia de um aviso",
			bajada: "Cada aviso diz o que foi medido, com que critério foi lido e o que convém fazer. Este é um do balanço hídrico, como chega pelo WhatsApp.",
			mensaje: {
				encabezado: "Estresse hídrico · Alerta antecipado",
				medido: "Água disponível 52,3 % · DPV 1,2 kPa",
				criterio: "Limiar 60 % · DPV máx. 1,7 · três dias seguidos",
				decision: "Aplicar se a previsão subir o DPV.",
				lote: "Talhão 14 · ambiente baixo",
				hora: "7:02"
			},
			partes: [
				{
					titulo: "O que foi medido",
					texto: "A água disponível vem do balanço hídrico diário do ambiente; o DPV, da temperatura e da umidade na localização do talhão."
				},
				{
					titulo: "O critério",
					texto: "O limiar depende da cultura e do estádio em que está. Um dia isolado não basta: o alerta pede três dias seguidos."
				},
				{
					titulo: "A decisão",
					texto: "O nível diz quão grave é e o que convém fazer. Se faltasse um dado, o aviso diria em vez de inventá-lo."
				}
			]
		},
		compromisos: {
			titulo: "Nossos compromissos",
			items: [
				{
					titulo: "Não inventamos dados.",
					texto: "Um dia sem clima fica como lacuna e uma análise que falta é avisada. Melhor um número a menos que um falso."
				},
				{
					titulo: "Não usamos caixas-pretas.",
					texto: "Cada cálculo segue uma regra que pode ser lida e discutida com o consultor."
				},
				{
					titulo: "Não substituímos o agrônomo.",
					texto: "Tiramos dele o trabalho de juntar dados para que tenha mais tempo no campo."
				},
				{
					titulo: "Recomendamos com independência.",
					texto: "A recomendação sai do talhão, não de um produto. Se a simulação mostra que uma dose não se paga, a plataforma diz."
				}
			]
		},
		lugar: {
			kicker: "Onde estamos",
			titulo: "Alta Gracia, Córdoba",
			texto: "No centro da região agrícola argentina, perto dos talhões que acompanhamos. Rinde Plus® é uma marca da Conextion S.A.S.",
			direccion: "Concejal Lorusso 762, Alta Gracia, Córdoba, Argentina",
			mapa: "Ver no mapa"
		}
	},
	educacion: {
		meta: {
			title: "O que há por trás de cada número · Rinde Plus",
			description: "Nove conceitos agronômicos e como aparecem na Rinde Plus: ambientes, lei do mínimo, água disponível, carryover, dose ótima, balanço hídrico, DPV, NDVI e lacuna."
		},
		kicker: "Educação",
		title: "O que há por trás de cada número",
		lead: "Os conceitos agronômicos por trás de cada decisão do talhão, o que significam e como aparecem na Rinde Plus. Na ordem da safra.",
		mapa: "Os nove conceitos",
		enPlataforma: "Na Rinde Plus",
		momentos: [
			{
				id: "planificar",
				nombre: "Planejar"
			},
			{
				id: "preparar",
				nombre: "Preparar o talhão"
			},
			{
				id: "fertilizar",
				nombre: "Adubar"
			},
			{
				id: "acompanar",
				nombre: "Acompanhar a cultura"
			},
			{
				id: "cerrar",
				nombre: "Fechar e aprender"
			}
		],
		probar: "Para testar",
		comoSeLee: "Como se lê",
		lecciones: [
			{
				id: "ambientes",
				momento: "planificar",
				termino: "Ambientes",
				definicion: "Zonas do talhão que se comportam de forma parecida pelo solo, relevo e histórico. Um mesmo talhão pode ter ambientes alto, médio e baixo, que produzem diferente e pedem manejos diferentes.",
				lectura: "Antes de comparar números, ver de que ambiente é cada um: uma produtividade baixa no ambiente baixo pode ser um bom resultado.",
				plataforma: {
					donde: "Ambientes e ensaios",
					texto: "Cada ambiente é desenhado sobre a imagem de satélite com sua própria cor, e essa cor o acompanha em toda a plataforma: os gráficos, os indicadores e as tabelas do talhão se separam por ambiente."
				},
				etiquetas: {
					alto: "Alto",
					medio: "Médio",
					bajo: "Baixo"
				}
			},
			{
				id: "ley-del-minimo",
				momento: "planificar",
				termino: "Lei do mínimo",
				definicion: "A produtividade fica limitada pelo nutriente mais escasso, mesmo que os outros sobrem. E acima de todos está a água: nenhum nutriente leva a produtividade além do que a água da safra permite.",
				lectura: "Adubar um nutriente que não limita não aumenta a produtividade. O que importa é o mais curto.",
				plataforma: {
					donde: "Lacunas de produtividade",
					texto: "Aparece como a produtividade base de cada ambiente: o que o solo dá sem adubação, numa barra em forma de silo. Embaixo aparece o nutriente que põe o teto, por exemplo «Limitação por nitrogênio (N)»."
				},
				demo: {
					ejemplo: "Exemplo com milho",
					pista: "Toque numa barra para adubar esse nutriente.",
					nutrientes: [
						"Nitrogênio",
						"Fósforo",
						"Potássio",
						"Cálcio",
						"Magnésio",
						"Enxofre"
					],
					simbolos: [
						"N",
						"P",
						"K",
						"Ca",
						"Mg",
						"S"
					],
					techo: "Teto da água",
					rinde: "Produtividade",
					limita: "Limita",
					agua: "a água",
					fertilizar: (n) => `Adubar com ${n}`,
					reiniciar: "Começar de novo"
				}
			},
			{
				id: "agua-util",
				momento: "preparar",
				termino: "Água disponível",
				definicion: "A água do solo que a cultura consegue aproveitar. Vai de 0 % no ponto de murcha, quando a cultura já não consegue extrair água, a 100 % na capacidade de campo, o máximo que o solo retém.",
				lectura: "Um 0 % não é solo seco: é água que a cultura já não pode usar. O que importa é quanto falta para o limiar da cultura.",
				plataforma: {
					donde: "Balanço hídrico",
					texto: "Um indicador circular mostra a água útil em porcentagem, em verde, amarelo ou vermelho conforme o quão perto a cultura está do seu limiar de estresse. No painel do talhão aparece por ambiente e, na análise de solo, camada por camada."
				},
				etiquetas: {
					pmp: "Ponto de murcha",
					cc: "Capacidade de campo",
					umbral: "Limiar",
					hoy: "Hoje"
				}
			},
			{
				id: "carry-over",
				momento: "preparar",
				termino: "Carryover de herbicidas",
				definicion: "A parte de um herbicida que continua no solo depois da aplicação e pode prejudicar a cultura seguinte. Degrada mais rápido com calor e chuva, e depende do solo e do princípio ativo.",
				lectura: "O que conta é o resíduo no dia da semeadura, não no da aplicação. Se na semeadura passa do limite da bula, é preciso esperar.",
				plataforma: {
					donde: "Herbicidas",
					texto: "Uma curva mostra como cai o resíduo de cada herbicida, com a data de hoje e a de semeadura marcadas. Ao lado, os dias de espera e um alerta por cor, de muito baixo a muito alto, conforme o que a próxima cultura tolera."
				},
				etiquetas: {
					aplicacion: "Aplicação",
					siembra: "Semeadura",
					limite: "Limite da bula",
					espera: "Dias de espera"
				}
			},
			{
				id: "dosis-optima",
				momento: "fertilizar",
				termino: "Dose de máxima eficiência econômica",
				definicion: "A produtividade sobe com a dose, mas cada quilo de fertilizante acrescenta menos que o anterior. A dose ótima econômica é onde o último quilo ainda se paga com o grão que acrescenta, antes da produtividade máxima.",
				lectura: "Buscar a produtividade máxima quase nunca é negócio: os últimos quilos de fertilizante custam mais do que devolvem.",
				plataforma: {
					donde: "Curvas de resposta",
					texto: "Cada dose aplicada aparece como um ponto contra a produtividade que alcançou, por ambiente, com uma linha de tendência que mostra onde a resposta se achata. A análise econômica da adubação soma o ganho e o retorno de cada aplicação."
				},
				etiquetas: {
					dosis: "Dose",
					rinde: "Produtividade",
					optima: "Ótima econômica",
					maximo: "Máxima"
				}
			},
			{
				id: "balance-hidrico",
				momento: "acompanar",
				termino: "Balanço hídrico e período crítico",
				definicion: "A conta diária da água do solo: soma a chuva e a irrigação e desconta o que a cultura consome. Abaixo do limiar, a cultura sofre. O período crítico são os estádios em que essa falta mais afeta a produtividade.",
				lectura: "O mesmo déficit pesa muito mais no período crítico. Aí convém olhar a previsão das próximas duas semanas.",
				plataforma: {
					donde: "Balanço hídrico",
					texto: "Um gráfico diário desde a semeadura acompanha a água útil frente ao limiar de estresse, com as chuvas embaixo. O período crítico aparece como uma faixa vermelha, e a plataforma conta os dias que faltam para começar."
				},
				etiquetas: {
					umbral: "Limiar",
					critico: "Período crítico",
					hoy: "Hoje",
					pronostico: "Previsão"
				}
			},
			{
				id: "dpv",
				momento: "acompanar",
				termino: "Déficit de pressão de vapor",
				definicion: "O DPV mede o quão seco está o ar: a diferença entre o vapor que poderia ter naquela temperatura e o que tem. Alto, o ar exige água da cultura; baixo, o ar úmido favorece os fungos.",
				lectura: "Um dia isolado fora da faixa a planta aguenta. O que pesa são vários dias seguidos.",
				plataforma: {
					donde: "Balanço hídrico e clima da safra",
					texto: "Um indicador em kPa diz se o DPV está bem, se há risco de fungos ou se está excessivo, e no clima da safra cada dia tem seu estado. Os dias de DPV alto também chegam no aviso pelo WhatsApp."
				},
				etiquetas: {
					alto: "Ar seco",
					sano: "Zona saudável",
					bajo: "Risco fúngico",
					dias: "Dias"
				}
			},
			{
				id: "ndvi",
				momento: "acompanar",
				termino: "NDVI",
				definicion: "Um índice calculado com a luz vermelha e infravermelha que a cultura reflete, vista do satélite. Mais alto, mais biomassa verde e ativa.",
				lectura: "Serve para comparar: zonas do mesmo talhão ou o mesmo talhão em outra data. As nuvens e sua sombra o enganam.",
				plataforma: {
					donde: "Mapas do talhão",
					texto: "A imagem de satélite é pintada sobre o talhão numa escala de cores de 0 a 1, com a data da imagem e as referências à mão. Ao passar o cursor se lê o valor de cada ponto."
				},
				etiquetas: {
					bajo: "Baixo",
					alto: "Alto",
					pixel: "Cada quadro: 10 × 10 m"
				}
			},
			{
				id: "brecha",
				momento: "cerrar",
				termino: "Produtividade potencial e lacuna",
				definicion: "A potencial é o teto que a água da safra impõe. A lacuna é o que falta entre esse teto e o que o talhão produz com os nutrientes do solo, adubando ou na colheita.",
				lectura: "Uma lacuna grande com água de sobra costuma falar de nutrientes. Se a água é que limita, adubar mais não a fecha.",
				plataforma: {
					donde: "Lacunas de produtividade",
					texto: "Um gráfico por ambiente põe lado a lado a produtividade base, a adubada, a potencial e a colhida. A distância até o potencial é a lacuna: a original e a que sobra depois de adubar."
				},
				etiquetas: {
					potencial: "Potencial",
					fertilizando: "Adubando",
					base: "Base",
					cosechado: "Colhida",
					brecha: "Lacuna"
				}
			}
		],
		fuentes: {
			titulo: "De onde vem a informação",
			corto: "Fontes",
			bajada: "Cada cálculo da Rinde Plus se apoia em bibliografia agronômica reconhecida, e a equipe o ajusta e revisa com dados de talhões reais.",
			propio: "Como ajustamos",
			propios: [
				{
					titulo: "Modelos da equipe agronômica",
					texto: "O carryover de herbicidas, os coeficientes de cultura do balanço hídrico e as exigências de nutrientes são calibrados com planilhas próprias, a partir das bulas e da experiência de campo."
				},
				{
					titulo: "Revisões com talhões reais",
					texto: "Os cálculos são revisados periodicamente com dados de campo de diferentes talhões e ambientes, e ajustados quando o que se mede não coincide com o que se estima."
				},
				{
					titulo: "Os ensaios de cada talhão",
					texto: "As curvas de resposta são montadas com as faixas e os ambientes que cada produtor carrega, assim a dose é lida com dados do seu próprio campo."
				}
			],
			terceros: "Bibliografia",
			ver: "Ver",
			datos: "Dados",
			datosTexto: "Solo de referência próprio, com GeoINTA, IDECOR e SoilGrids, ajustado com a análise de cada talhão. Clima de vários provedores meteorológicos selecionados. Imagens Sentinel-2: contém dados modificados do Copernicus Sentinel.",
			proximamente: {
				etiqueta: "Em breve",
				titulo: "Todas as nossas fontes, num só lugar",
				texto: "Vamos reunir num só lugar nossos trabalhos técnicos e todas as fontes em que a Rinde Plus se apoia, para que qualquer pessoa possa consultá-las e revisá-las."
			}
		}
	}
};
//#endregion
//#region src/i18n/locales/producto.pt.js
var producto = {
	ia: {
		meta: {
			title: "Rinde Plus na sua IA · Claude, ChatGPT e Gemini",
			description: "Com o conector MCP da Rinde Plus, Claude, ChatGPT e Gemini consultam os alertas, o clima e as safras de cada talhão e, com permissão, registram chuvas, aplicações e monitoramentos."
		},
		kicker: "Rinde Plus na sua IA",
		titulo: "Seus talhões, na conversa com a sua IA",
		lead: "A Rinde Plus se conecta com Claude, ChatGPT e Gemini. A IA consulta os dados de cada talhão para responder e, com permissão, registra o que acontece no campo: sem trocar de tela, com a mesma conta.",
		ctaConectar: "Como conectar",
		ctaHablar: "Falar com a equipe",
		secciones: {
			que: "O que é",
			ejemplos: "Exemplos",
			puede: "O que pode fazer",
			conectar: "Como conectar",
			seguridad: "Segurança"
		},
		que: {
			titulo: "Um conector, a IA de sempre",
			parrafos: ["MCP (Model Context Protocol) é o padrão aberto com que uma IA se conecta a outras ferramentas. A Rinde Plus tem seu próprio conector: um endereço que se adiciona uma vez na IA que já se usa.", "A partir daí a IA deixa de responder com médias da internet e passa a falar do próprio campo: quais talhões têm alertas, quanto choveu em cada um, em que estádio está a cultura ou que risco de carryover tem um herbicida."],
			clientes: "Funciona com"
		},
		ejemplos: {
			titulo: "Perguntas que já dá para fazer",
			bajada: "A cada pergunta, a IA escolhe o que consultar na Rinde Plus e responde com os dados da conta.",
			items: [
				{
					pregunta: "Quais talhões têm alertas críticos hoje?",
					usa: "Alertas"
				},
				{
					pregunta: "Quanto choveu no Talhão 14 nos últimos 15 dias e o que diz a previsão?",
					usa: "Clima"
				},
				{
					pregunta: "Um resumo das safras de soja da La Esperanza, para mandar ao produtor.",
					usa: "Talhões e safras"
				},
				{
					pregunta: "Posso semear milho no Talhão 9 com o herbicida aplicado em junho?",
					usa: "Carryover"
				},
				{
					pregunta: "Registrar 23 mm de chuva de ontem nos talhões da fazenda Santa Rosa.",
					usa: "Registro de chuva"
				},
				{
					pregunta: "Com este laudo do laboratório, cadastrar a análise de solo do Talhão 3.",
					usa: "Análise de solo"
				}
			]
		},
		puede: {
			titulo: "O que pode fazer",
			consultar: {
				titulo: "Consultar",
				texto: "Sempre disponível.",
				items: [
					"Talhões e safras: cultura, cultivar, data de semeadura, estádio e produtividade",
					"Alertas de todos os talhões ou de um, com severidade e zonas",
					"Clima: chuva e temperatura de 15 dias e previsão de 15 dias",
					"Risco de carryover de herbicidas por zona e princípio ativo",
					"A documentação da Rinde Plus, para explicar alertas e cálculos"
				]
			},
			cargar: {
				titulo: "Registrar e alterar dados",
				texto: "Só se for habilitado ao conectar, e com confirmação.",
				items: [
					"Chuvas e irrigações",
					"Aplicações e monitoramentos",
					"Produtividade colhida e dados da safra",
					"Análises de solo, também a partir do laudo do laboratório",
					"De quais talhões chegam os alertas e as preferências do assistente"
				]
			}
		},
		conectar: {
			titulo: "Como conectar",
			bajada: "Três passos, uma única vez. Disponível para qualquer usuário com um plano ativo.",
			url: "https://mcp.rindeplus.com",
			copiar: "Copiar",
			copiado: "Copiado",
			pasos: [
				{
					titulo: "Copiar o endereço",
					texto: "É o mesmo para todas as IAs."
				},
				{
					titulo: "Adicionar como conector",
					texto: "Nas configurações da IA, como conector personalizado ou servidor MCP remoto."
				},
				{
					titulo: "Entrar com a Rinde Plus",
					texto: "Abre-se o acesso da Rinde Plus: ali se escolhe se a IA só consulta ou também registra dados."
				}
			],
			clientes: [
				{
					nombre: "Claude",
					texto: "No claude.ai ou no Claude Desktop: Configurações → Conectores → Adicionar conector personalizado."
				},
				{
					nombre: "ChatGPT",
					texto: "Com o modo desenvolvedor ativado: Configurações → Aplicativos e conectores → Criar."
				},
				{
					nombre: "Gemini",
					texto: "No Gemini Enterprise ou no Gemini CLI, como servidor MCP remoto."
				}
			],
			tutoriales: "Na plataforma, em Tutoriais, há um vídeo passo a passo para cada uma."
		},
		seguridad: {
			titulo: "Segurança e controle",
			items: [
				{
					titulo: "Sem compartilhar a senha",
					texto: "A conexão usa OAuth: o acesso é feito na Rinde Plus e a IA recebe uma permissão, nunca a senha."
				},
				{
					titulo: "Consultar, ou também registrar",
					texto: "Consultar vem sempre; registrar e alterar dados é uma opção à parte ao conectar."
				},
				{
					titulo: "Cada registro é confirmado",
					texto: "Antes de gravar, a IA mostra o que vai registrar; só é salvo depois da confirmação."
				},
				{
					titulo: "As permissões da web",
					texto: "A IA vê só os talhões do usuário e faz só o que o seu perfil permite na plataforma."
				},
				{
					titulo: "Conexão com validade",
					texto: "Cada conexão dura 30 dias; depois é preciso entrar de novo."
				}
			]
		}
	},
	herramientas: {
		meta: {
			title: "Ferramentas · Rinde Plus",
			description: "Clima, balanço hídrico, solo, ambientes, monitoramento, adubação, margem, alertas e relatórios: tudo o que a Rinde Plus acompanha em cada talhão."
		},
		kicker: "Ferramentas",
		titulo: "Tudo o que a Rinde Plus acompanha em cada talhão",
		lead: "Cada ferramenta lê o talhão com seus ambientes, seu solo e seu clima, e todas compartilham os mesmos dados: o que se cadastra uma vez serve em todas.",
		grupos: [
			{
				id: "clima-agua",
				titulo: "Clima e água",
				resumen: "Chuva, temperatura, água útil e irrigação de cada talhão.",
				items: [
					{
						icono: "clima",
						titulo: "Clima da safra",
						texto: "Chuva, temperatura e umidade na localização do talhão, com a previsão dos próximos dias."
					},
					{
						icono: "agua",
						titulo: "Balanço hídrico",
						texto: "A água disponível no perfil, dia a dia e por ambiente, com a origem de cada valor."
					},
					{
						icono: "riego",
						titulo: "Irrigação",
						texto: "Quanta água falta para atingir a produtividade-alvo, e o registro de cada irrigação."
					},
					{
						icono: "calor",
						titulo: "Calor e DPV",
						texto: "Déficit de pressão de vapor com uma faixa própria para cada estádio da cultura."
					}
				]
			},
			{
				id: "suelo",
				titulo: "Solo",
				resumen: "Análises, laboratórios, corretivos e carry-over.",
				items: [
					{
						icono: "suelo",
						titulo: "Análise de solo",
						texto: "Química, textura, água disponível, compactação e densidade, interpretadas com as faixas do método do laboratório."
					},
					{
						icono: "laboratorio",
						titulo: "Laboratórios conectados",
						texto: "O laboratório cadastra suas análises direto na planilha da conta, com registro de cada alteração."
					},
					{
						icono: "enmienda",
						titulo: "Corretivos",
						texto: "O que corrigir no solo e quanto, por ambiente."
					},
					{
						icono: "herbicida",
						titulo: "Carryover de herbicidas",
						texto: "Que cultura pode ser semeada depois de cada aplicação, por zona e princípio ativo."
					}
				]
			},
			{
				id: "cultivo",
				titulo: "Cultura e sanidade",
				resumen: "Ambientes, mapas, monitoramento e adversidades.",
				items: [
					{
						icono: "ambientes",
						titulo: "Ambientes e ensaios",
						texto: "O talhão dividido em ambientes, com as faixas de ensaio de cada produtor."
					},
					{
						icono: "satelite",
						titulo: "Mapas e imagens",
						texto: "Índices de satélite Sentinel-2 e os mapas do talhão numa mesma tela."
					},
					{
						icono: "monitoreo",
						titulo: "Monitoramento",
						texto: "Visitas a campo com sua localização; as do monitor ficam para revisão."
					},
					{
						icono: "adversidad",
						titulo: "Adversidades",
						texto: "Granizo, geadas ou pragas, com fotos, vídeos e imagens de satélite."
					},
					{
						icono: "vigia",
						titulo: "Estresse da cultura",
						texto: "Índice de estresse VIG IA para decidir quando vale a pena um bioinsumo."
					}
				]
			},
			{
				id: "nutricion-margen",
				titulo: "Nutrição e margem",
				resumen: "Doses, curvas de resposta, lacunas e margem.",
				items: [
					{
						icono: "dosis",
						titulo: "Adubação",
						texto: "A dose de máxima eficiência econômica por ambiente, com os preços do talhão."
					},
					{
						icono: "curva",
						titulo: "Curvas de resposta",
						texto: "Quanto rende cada quilo de nutriente, com os ensaios do próprio campo."
					},
					{
						icono: "brecha",
						titulo: "Lacunas de produtividade",
						texto: "Produtividade base, potencial, adubada e colhida: onde se perdeu produtividade."
					},
					{
						icono: "margen",
						titulo: "Análise econômica",
						texto: "A margem do talhão e de cada ambiente antes de decidir."
					}
				]
			},
			{
				id: "avisos",
				titulo: "Alertas e relatórios",
				resumen: "Alertas por WhatsApp, relatórios em PDF e IA.",
				items: [
					{
						icono: "alerta",
						titulo: "Alertas",
						texto: "Hídricos, de calor, de doenças e de fitotoxicidade, com sua severidade e as zonas do talhão."
					},
					{
						icono: "whatsapp",
						titulo: "Assistente pelo WhatsApp",
						texto: "Um aviso diário que pode ser respondido, e o registro de chuvas, irrigações e monitoramentos pelo chat."
					},
					{
						icono: "informe",
						titulo: "Relatórios em PDF",
						texto: "Do talhão, de adubação, hídrico e de sanidade, prontos para compartilhar."
					},
					{
						icono: "ia",
						titulo: "Rinde Plus na sua IA",
						texto: "Os mesmos dados no Claude, no ChatGPT e no Gemini.",
						pagina: "ia"
					}
				]
			}
		],
		verMas: "Ver mais"
	},
	guia: {
		meta: {
			title: "Uso da plataforma · Rinde Plus",
			description: "Primeiros passos na Rinde Plus: entrar, cadastrar talhões e solo, acompanhar a safra, receber avisos e compartilhar relatórios."
		},
		kicker: "Uso da plataforma",
		titulo: "Primeiros passos na Rinde Plus",
		lead: "Do primeiro cadastro ao primeiro aviso, na ordem em que a plataforma é usada.",
		secciones: {
			pasos: "Primeiros passos",
			ayuda: "Tutoriais e ajuda"
		},
		pasosTitulo: "Primeiros passos",
		pasosBajada: "Seis passos, do primeiro cadastro ao primeiro alerta.",
		pasos: [
			{
				titulo: "Entrar",
				texto: "Em cloud.rindeplus.com, com o usuário criado pelo administrador da conta. No celular, instala-se como um app.",
				enlace: "instalar"
			},
			{
				titulo: "Cadastrar fazendas e talhões",
				texto: "Empresas, fazendas, talhões e safras pelo painel de administração, um por um ou com o cadastro em massa de contornos."
			},
			{
				titulo: "Incluir o solo",
				texto: "As análises são lançadas em planilha, importadas do arquivo do laboratório ou cadastradas pelo próprio laboratório."
			},
			{
				titulo: "Acompanhar cada talhão",
				texto: "A tela do talhão reúne clima, água disponível, ambientes, monitoramentos, aplicações e alertas da safra."
			},
			{
				titulo: "Receber os avisos",
				texto: "Cada usuário escolhe de quais empresas e talhões recebe os alertas pelo WhatsApp. O aviso pode ser respondido."
			},
			{
				titulo: "Compartilhar e perguntar",
				texto: "Relatórios em PDF prontos para enviar e, se conectada, as mesmas consultas pelo Claude, ChatGPT ou Gemini.",
				enlace: "ia"
			}
		],
		tutoriales: {
			titulo: "Tutoriais em vídeo",
			texto: "Dentro da plataforma, o botão Tutoriais abre vídeos curtos de cada tela, com busca e um link para compartilhar cada um.",
			ingresar: "Entrar na plataforma"
		},
		ayuda: {
			titulo: "Se algo não der certo",
			texto: "A equipe responde pelo WhatsApp, com alguém que conhece a plataforma e o campo.",
			cta: "Escrever para a equipe"
		}
	},
	novedades: {
		meta: {
			title: "Novidades · Rinde Plus",
			description: "O que a plataforma Rinde Plus incorporou por último, do mais recente ao mais antigo."
		},
		kicker: "Novidades",
		titulo: "O mais recente na Rinde Plus",
		lead: "O que foi incorporado à plataforma, do mais recente ao mais antigo.",
		entradas: [
			{
				fecha: "2026-12-02",
				tipo: "nuevo",
				area: "Rinde Plus na sua IA",
				titulo: "A análise de solo, a partir do laudo do laboratório",
				texto: "Basta passar o laudo do laboratório para a IA e ela cadastra a análise do talhão: antes pergunta o que falta e mostra a prévia. O cadastro pode ser desfeito.",
				pagina: "ia"
			},
			{
				fecha: "2026-12-02",
				tipo: "nuevo",
				area: "Conta",
				titulo: "Contas vinculadas",
				texto: "Quem trabalha para várias contas as vincula pelo seu perfil e passa de uma para outra pelo cabeçalho, com um só acesso."
			},
			{
				fecha: "2026-12-01",
				tipo: "mejora",
				area: "Adversidades",
				titulo: "Fotos, vídeos e imagens de satélite em cada adversidade",
				texto: "Cada adversidade leva suas fotos, capturas de tela, vídeos, documentos ou imagens de satélite, guardados de forma privada."
			},
			{
				fecha: "2026-11-30",
				tipo: "nuevo",
				area: "Solo",
				titulo: "Usuário laboratório",
				texto: "Cada conta pode dar ao seu laboratório um usuário próprio para cadastrar as análises direto nas suas planilhas, com registro de cada alteração.",
				pagina: "herramientas"
			},
			{
				fecha: "2026-11-30",
				tipo: "mejora",
				area: "Alertas",
				titulo: "Escolher de quais talhões chegam os alertas",
				texto: "Cada usuário liga ou desliga os alertas do WhatsApp por empresa, fazenda ou talhão, inclusive pedindo ao assistente ou à IA."
			},
			{
				fecha: "2026-11-30",
				tipo: "mejora",
				area: "Monitoramento",
				titulo: "Monitoramentos com revisão",
				texto: "As visitas do monitor ficam pendentes até o responsável revisá-las, e a home filtra os talhões com visitas a revisar."
			},
			{
				fecha: "2026-11-26",
				tipo: "nuevo",
				area: "Plantas de cobertura",
				titulo: "Avisos de dessecação pelo WhatsApp",
				texto: "O assistente avisa quando convém dessecar a planta de cobertura, pergunta se já foi feito e registra."
			},
			{
				fecha: "2026-11-26",
				tipo: "mejora",
				area: "Clima",
				titulo: "DPV com faixa por estádio",
				texto: "O déficit de pressão de vapor é calculado para o dia inteiro, e cada estádio da cultura tem sua própria faixa."
			}
		],
		tipos: {
			nuevo: "Novo",
			mejora: "Melhoria"
		},
		ver: "Ver mais"
	}
};
//#endregion
//#region src/i18n/locales/ui.pt.js
var ui_pt_default = {
	ui: {
		ventana: "cloud.rindeplus.com",
		momentos: {
			planificar: "Ambientes e ensaios",
			preparar: "Herbicidas",
			fertilizar: "Curvas de resposta",
			acompanar: "Clima da safra",
			cerrar: "Lacunas de produtividade"
		},
		agua: {
			titulo: "Balanço hídrico",
			etiqueta: "Água útil",
			estado: "Alerta",
			ambientes: "Água útil por ambiente",
			zonas: [
				{
					nombre: "Alto",
					valor: 62,
					nivel: "ok"
				},
				{
					nombre: "Médio",
					valor: 48,
					nivel: "alerta"
				},
				{
					nombre: "Baixo",
					valor: 31,
					nivel: "critico"
				}
			],
			pie: "Faltam 12 dias para o início do Período Crítico"
		},
		alertas: {
			titulo: "Alertas",
			accion: "Ação recomendada:",
			items: [
				{
					nivel: "critico",
					rotulo: "Crítico",
					titulo: "Estresse hídrico severo",
					lote: "Talhão 14 · La Esperanza",
					texto: "avaliar a irrigação no ambiente baixo.",
					seccion: "Balanço hídrico"
				},
				{
					nivel: "alerta",
					rotulo: "Alerta",
					titulo: "Período crítico próximo",
					lote: "Talhão 9 · San Carlos",
					texto: "revisar a água útil antes da floração.",
					seccion: "Ciclo"
				},
				{
					nivel: "info",
					rotulo: "Info",
					titulo: "Risco de carry-over",
					lote: "Talhão 3 · Santa Rosa",
					texto: "Atrazina, próxima cultura milho.",
					seccion: "Herbicidas"
				}
			]
		},
		whatsapp: {
			contacto: "Rinde Plus",
			hora: "7:02",
			saludo: "Olá 👋 Compartilhamos o estado atual dos seus talhões:",
			campo: "Em *San Carlos*:",
			lineas: [
				"Previsão de 42,5 mm em 14 dias",
				"Temperatura máxima: 33 °C em 12/11",
				"DPV alto: de 10/11 a 12/11"
			],
			cierre: "Há alertas de estresse hídrico e carry-over em 3 talhões. Quer saber mais?",
			boton: "Ver detalhe",
			respuesta: "Ver detalhe",
			detalle: {
				titulo: "*Alertas por talhão*",
				lote: "_Talhão 14_ · La Esperanza (Soja)",
				lineas: ["Estresse hídrico: água útil 31 % (limiar 50 %)", "Risco de carry-over: Atrazina, próxima cultura milho"],
				hora: "7:03"
			}
		},
		mapa: {
			titulo: "Mapas do talhão",
			capa: "NDVI",
			fecha: "28 nov",
			escala: ["Absoluta", "Relativa"],
			bajo: "Baixo",
			alto: "Alto"
		},
		suelo: {
			titulo: "Análise de solo",
			muestra: "Talhão 14 · 0–20 cm",
			filas: [
				{
					rotulo: "Matéria orgânica",
					valor: "2,8 %",
					nivel: "alerta",
					estado: "Médio"
				},
				{
					rotulo: "Fósforo (Bray)",
					valor: "9 ppm",
					nivel: "critico",
					estado: "Baixo"
				},
				{
					rotulo: "pH",
					valor: "6,1",
					nivel: "ok",
					estado: "Adequado"
				},
				{
					rotulo: "Nitratos",
					valor: "14 ppm",
					nivel: "alerta",
					estado: "Médio"
				}
			]
		},
		clima: {
			titulo: "Clima",
			lluvia: "Chuva",
			dias: [
				{
					dia: "Hoje",
					cielo: "sol",
					max: 31,
					min: 17,
					mm: 0
				},
				{
					dia: "Qui",
					cielo: "nubes-sol",
					max: 29,
					min: 16,
					mm: 0
				},
				{
					dia: "Sex",
					cielo: "lluvia",
					max: 24,
					min: 15,
					mm: 18
				},
				{
					dia: "Sáb",
					cielo: "lluvia",
					max: 22,
					min: 13,
					mm: 12
				},
				{
					dia: "Dom",
					cielo: "nubes",
					max: 25,
					min: 12,
					mm: 0
				},
				{
					dia: "Seg",
					cielo: "sol",
					max: 28,
					min: 14,
					mm: 0
				}
			]
		},
		fert: {
			titulo: "Análise econômica da adubação",
			resumen: "Resumo do talhão",
			filas: [
				{
					rotulo: "Resposta estimada",
					valor: "0,8 t/ha"
				},
				{
					rotulo: "Receita extra",
					valor: "USD 152/ha"
				},
				{
					rotulo: "Custo",
					valor: "USD 96/ha"
				}
			],
			ganancia: {
				rotulo: "Lucro estimado",
				valor: "USD 56/ha"
			}
		},
		lote: {
			nombre: "Talhão 14",
			detalle: "La Esperanza · Soja · 86 ha",
			ambiente: "Ambiente alto",
			rinde: "4.200 kg/ha potencial"
		},
		tablero: {
			titulo: "Talhões",
			resumen: "12 talhões · 3 com alertas",
			filas: [
				{
					lote: "Talhão 14",
					cultivo: "Soja",
					nivel: "critico",
					agua: 31
				},
				{
					lote: "Talhão 9",
					cultivo: "Milho",
					nivel: "alerta",
					agua: 48
				},
				{
					lote: "Talhão 3",
					cultivo: "Soja",
					nivel: "ok",
					agua: 66
				},
				{
					lote: "Talhão 7",
					cultivo: "Girassol",
					nivel: "ok",
					agua: 71
				}
			]
		}
	},
	mosaico: {
		titulo: "Todo o talhão, em um só lugar",
		bajada: "Clima, solo, mapas e margem cruzados para cada talhão. É assim que algumas das ferramentas aparecem.",
		cta: "Ver todas as ferramentas",
		tarjetas: {
			agua: {
				rotulo: "Balanço hídrico",
				texto: "A água útil de cada talhão e de cada ambiente, com o limiar da sua fase."
			},
			whatsapp: {
				rotulo: "Aviso por WhatsApp",
				texto: "Um resumo diário dos talhões, que pode ser respondido para pedir o detalhe."
			},
			alertas: {
				rotulo: "Alertas",
				texto: "Qual talhão precisa de atenção hoje e o que convém fazer."
			},
			mapa: {
				rotulo: "Mapas do talhão",
				texto: "Índices de satélite e ambientes na mesma visão."
			},
			clima: {
				rotulo: "Clima",
				texto: "Chuva, temperatura e previsão na localização do talhão."
			},
			fert: {
				rotulo: "Análise econômica",
				texto: "Se a dose se paga, com os preços cadastrados no talhão."
			}
		}
	}
};
//#endregion
//#region src/i18n/locales/pt.jsx
var paginas = {
	...paginas$1,
	...producto
};
var APP = /* @__PURE__ */ jsx("a", {
	className: "rp-install__link",
	href: APP_URL,
	children: "cloud.rindeplus.com"
});
//#endregion
//#region src/i18n/I18nContext.jsx
var DICTIONARIES = {
	es,
	en,
	pt: {
		...ui_pt_default,
		paginas,
		meta: {
			title: "Rinde Plus · Inteligência agronômica para cada talhão",
			description: "A Rinde Plus integra o clima, o solo, os ambientes e o histórico de cada talhão e transforma tudo em decisões: o que fazer, quando e se vale a pena."
		},
		whatsapp: {
			message: "Olá, quero mais informações sobre a Rinde Plus",
			cta: "Vamos conversar pelo WhatsApp"
		},
		header: {
			openMenu: "Abrir menu",
			nav: {
				producto: "Produto",
				herramientas: "Ferramentas",
				recursos: "Recursos",
				about: "Sobre nós",
				contact: "Contato"
			},
			paneles: {
				producto: {
					inicio: {
						titulo: "Página inicial",
						items: {
							impacto: {
								titulo: "Impacto",
								texto: "Hectares, grão e carbono da última safra."
							},
							campania: {
								titulo: "Como acompanha a safra",
								texto: "Do planejamento ao fechamento, em cinco momentos."
							},
							beneficios: {
								titulo: "Por que Rinde Plus",
								texto: "O talhão e não a média, com recomendações independentes."
							}
						}
					},
					ia: {
						titulo: "Rinde Plus na sua IA",
						texto: "Seus talhões no Claude, ChatGPT e Gemini, com um conector MCP.",
						cta: "Ver como funciona"
					}
				},
				herramientas: { ver: "Todas as ferramentas" },
				recursos: {
					guia: {
						titulo: "Uso da plataforma",
						instalar: "O app no celular"
					},
					educacion: { titulo: "Educação" }
				},
				contacto: {
					oficina: "Escritório",
					copiar: "Copiar o e-mail",
					copiado: "Copiado",
					escribir: "Escrever um e-mail"
				}
			},
			subnav: "Seções desta página",
			secciones: {
				impacto: "Impacto",
				funcionalidades: "Plataforma",
				herramientas: "Ferramentas",
				beneficios: "Vantagens",
				instalar: "App",
				contacto: "Contato"
			},
			themeDark: "Modo escuro",
			themeLight: "Modo claro",
			themeSwitchAria: "Alternar entre modo claro e escuro",
			toLight: "Ativar modo claro",
			toDark: "Ativar modo escuro",
			login: "Entrar",
			loginLong: "Entrar na plataforma",
			language: "Idioma",
			logoAlt: "Rinde Plus"
		},
		destacados: {
			titulo: "Destaques",
			items: [{
				id: "ia",
				pagina: "ia",
				kicker: "Rinde Plus na sua IA",
				titulo: "Seus talhões, na conversa com a sua IA",
				texto: "Com o conector MCP da Rinde Plus, a IA que já se usa no dia a dia consulta os alertas, o clima e as safras de cada talhão e, com permissão, registra chuvas, aplicações ou monitoramentos. Sempre com os dados da conta, nunca com médias da internet.",
				puntos: [
					"Claude, ChatGPT e Gemini",
					"Consulta e registra, com confirmação",
					"Acesso com a conta da Rinde Plus"
				],
				cta: "Ver como funciona",
				visual: "chat"
			}]
		},
		chatIa: {
			aria: "Exemplo de conversa com uma IA conectada à Rinde Plus",
			pregunta: "Quais talhões têm alerta de estresse hídrico esta semana?",
			herramienta: "Consultou a Rinde Plus",
			respuesta: "Dois talhões da La Esperanza estão em alerta:",
			lotes: [{
				nombre: "Talhão 14 (soja)",
				texto: "água disponível em 48 %, abaixo do limite da fase."
			}, {
				nombre: "Talhão 9 (milho)",
				texto: "55 %, perto do limite."
			}],
			cierre: "A previsão não traz chuva até quinta-feira. Registro a irrigação do Talhão 14?",
			composer: "Responder…",
			enviar: "Enviar"
		},
		hero: {
			titleA: "Inteligência agronômica",
			titleB: "para cada talhão",
			subtitle: /* @__PURE__ */ jsxs(Fragment$1, { children: [
				"A Rinde Plus integra o clima, o solo, os ambientes e o histórico de cada talhão e transforma tudo em ",
				/* @__PURE__ */ jsx("strong", { children: "decisões" }),
				": o que fazer, quando e se vale a pena."
			] }),
			ctaTalk: "Vamos falar dos seus talhões",
			ctaCampaign: "Ver a plataforma",
			mapAria: "Talhão desenhado com seu mapa de vigor por ambiente, linhas de plantio e curvas de nível",
			avisos: {
				planificar: {
					titulo: "Planejamento",
					texto: "Produtividade potencial por ambiente, pronta."
				},
				preparar: {
					titulo: "Solo",
					texto: "Análise de solo interpretada."
				},
				fertilizar: {
					titulo: "Adubação",
					texto: "Dose de máxima eficiência econômica por ambiente."
				},
				sequia: {
					titulo: "Alerta hídrico",
					texto: "Irrigação necessária para atingir a produtividade-alvo."
				},
				calor: {
					titulo: "Alerta de calor",
					texto: "Estresse térmico previsto para os próximos dias."
				},
				lluvia: {
					titulo: "Alerta sanitário",
					texto: "Risco de doenças fúngicas depois da chuva."
				},
				cerrar: {
					titulo: "Fechamento da safra",
					texto: "Lacuna de produtividade por ambiente, calculada."
				}
			}
		},
		trusted: { title: "Confiam em nós" },
		impacto: {
			title: "Mais grão e mais captura de CO₂",
			subtitle: (d) => `Números da safra ${d.campana} nos talhões que a Rinde Plus acompanha.`,
			indicadores: {
				hectareas: (d) => `monitorados na última safra (${d.campana})`,
				grano: () => "de grão extra pelo manejo de lacunas",
				carbono: () => "de CO₂ extra que fica no solo",
				suelo: () => "análises de solo interpretadas"
			},
			pista: "Os indicadores com seta abrem o detalhe por cultura",
			cerrar: "Fechar detalhe",
			cultivos: {
				maiz: "Milho",
				soja: "Soja",
				trigo: "Trigo",
				girasol: "Girassol",
				otros: "Outras culturas"
			},
			total: "Total",
			tablas: {
				hectareas: {
					titulo: (d) => `Hectares por cultura, safra ${d.campana}`,
					columnas: [
						"Cultura",
						"Hectares",
						"Parcela",
						"Produtividade média (kg/ha)"
					]
				},
				grano: {
					titulo: (d) => `Grão extra por cultura, safra ${d.campana}`,
					columnas: [
						"Cultura",
						"kg/ha extra",
						"Grão extra"
					]
				},
				carbono: {
					titulo: (d) => `Carbono extra por cultura (t CO₂), safra ${d.campana}`,
					columnas: [
						"Cultura",
						"Fixado",
						"Volta ao solo",
						"Fica estável"
					]
				},
				suelo: {
					titulo: (d) => `Análises de solo por cultura, safra ${d.campana}`,
					columnas: [
						"Cultura",
						"Análises",
						"Parcela"
					]
				}
			},
			pie: { linea: (d) => `+${d.historia} ha de dados produtivos em ${d.campanas} safras (${d.desde} a ${d.hasta})` }
		},
		fx: {
			title: "O que a Rinde Plus faz",
			subtitle: "Uma só ferramenta que acompanha cada talhão durante toda a safra, do planejamento ao fechamento.",
			momentos: "Momentos da safra",
			siguiente: "Próximo",
			anterior: "Anterior",
			volverInicio: "Voltar ao início",
			charts: {
				zones: [
					"Alto",
					"Médio",
					"Baixo"
				],
				potentialCaption: "Produtividade base e potencial por ambiente",
				residueCaption: "Resíduo e risco de fitotoxicidade",
				doseCaption: "Dose de máxima eficiência econômica",
				today: "Hoje",
				forecastCaption: "Clima e previsão do talhão",
				fourYields: [
					"Potencial",
					"Adubada",
					"Colhida",
					"Base"
				],
				gapCaption: "Lacuna de produtividade"
			},
			panels: {
				planificar: {
					tag: "Planejar",
					name: "A produtividade que cada talhão pode alcançar",
					description: "Quanto cada ambiente do talhão pode produzir, segundo o solo, a análise própria e a água da safra.",
					bullets: [
						"Solo de referência e análise própria",
						"Irrigação necessária para a produtividade-alvo",
						"Produtividade base e potencial de cada ambiente"
					]
				},
				preparar: {
					tag: "Preparar o talhão",
					name: "A água do perfil e o resíduo de herbicidas",
					description: "A água que a planta de cobertura usa frente a um pousio, e quanto herbicida resta conforme chuva, irrigação e data.",
					bullets: [
						"Alerta de fitotoxicidade para a próxima cultura",
						"Aplicações da safra anterior incluídas",
						"Análise de solo e plano de correção"
					]
				},
				fertilizar: {
					tag: "Adubar",
					name: "A dose que se paga",
					description: "Simulação por produto e dose com o balanço de nutrientes, a curva de resposta e os preços cadastrados no talhão.",
					bullets: [
						"Dose de máxima eficiência econômica",
						"Produtividade adubada, sem passar do potencial",
						"Margem bruta por talhão e por ambiente"
					]
				},
				acompanar: {
					tag: "Acompanhar a cultura",
					name: "Avisos do que vem em cada talhão",
					description: "Clima e previsão por talhão, e monitoramento a campo com catálogos de plantas daninhas, pragas e doenças.",
					bullets: [
						"Alertas de estresse térmico e doenças",
						"Recomendação que vai ao plano de aplicações",
						"Avisos diários pelo WhatsApp, com resposta"
					]
				},
				cerrar: {
					tag: "Fechar e aprender",
					name: "Onde se perdeu produtividade",
					description: "O que cada talhão podia produzir contra o que foi colhido, e o planejado contra o realizado, em produtividade e em margem.",
					bullets: [
						"Lacuna de produtividade por talhão e ambiente",
						"Mapa de análise entre talhões e safras",
						"Visão consolidada por empresa"
					]
				}
			}
		},
		benefits: {
			aria: "Por que Rinde Plus",
			roledesc: "carrossel",
			slideRoledesc: "item",
			slideLabel: (i, n) => `${i} de ${n}`,
			prev: "Item anterior",
			next: "Próximo item",
			dotLabel: (i, title) => `Item ${i}: ${title}`,
			items: [
				{
					title: "O seu talhão, não a média",
					copy: "Cada decisão parte do clima, do solo e do histórico daquele talhão, não do que é típico da região.",
					detail: "Desenhado sobre imagem de satélite com seus ambientes. Dois talhões vizinhos podem pedir decisões diferentes."
				},
				{
					title: "Mais talhões, sem perder detalhe",
					copy: "Clima, solo, ambientes, monitoramento e histórico já cruzados num só lugar, sem montar planilhas.",
					detail: "O tempo que ia em juntar dados fica para percorrer o campo e decidir."
				},
				{
					title: "O que fazer e quando",
					copy: "Não só ver o talhão num mapa: saber o que vale fazer e em que momento.",
					detail: "Alertas de clima, doenças e fitotoxicidade, e um aviso diário pelo WhatsApp que pode ser respondido."
				},
				{
					title: "Independente",
					copy: "A Rinde Plus não vende insumos: às\xA0vezes a melhor decisão é não aplicar.",
					detail: "Antes de aplicar, a simulação com os preços do talhão mostra se a dose se paga."
				}
			]
		},
		cta: {
			title: "Vamos falar dos seus talhões",
			vision: "Nossa visão: que cada talhão seja decidido com critério agronômico, não só os de quem pode pagar uma equipe técnica.",
			button: "Vamos conversar pelo WhatsApp",
			hint: "Sem formulários · resposta da equipe em menos de 24 h"
		},
		install: {
			titleA: "A Rinde Plus no celular,",
			titleB: "como um app",
			subtitle: "Instale pelo navegador em quatro passos, sem passar por nenhuma loja.",
			ios: {
				name: "iPhone",
				steps: [
					/* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Abrir ",
						APP,
						" no ",
						/* @__PURE__ */ jsx("strong", { children: "Safari" }),
						"."
					] }),
					/* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Tocar em ",
						/* @__PURE__ */ jsx("strong", { children: "Compartilhar" }),
						" ",
						/* @__PURE__ */ jsx(LuShare, {
							className: "rp-install__inline-icon",
							"aria-hidden": "true"
						}),
						", na barra de baixo."
					] }),
					/* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Escolher ",
						/* @__PURE__ */ jsx("strong", { children: "Adicionar à Tela de Início" }),
						"."
					] }),
					/* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Tocar em ",
						/* @__PURE__ */ jsx("strong", { children: "Adicionar" }),
						" para confirmar."
					] })
				]
			},
			android: {
				name: "Android",
				steps: [
					/* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Abrir ",
						APP,
						" no ",
						/* @__PURE__ */ jsx("strong", { children: "Chrome" }),
						"."
					] }),
					/* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Tocar no menu ",
						/* @__PURE__ */ jsx("strong", { children: "⋮" }),
						" no canto superior direito."
					] }),
					/* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Escolher ",
						/* @__PURE__ */ jsx("strong", { children: "Instalar app" }),
						" ou ",
						/* @__PURE__ */ jsx("strong", { children: "Adicionar à tela inicial" }),
						"."
					] }),
					/* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Tocar em ",
						/* @__PURE__ */ jsx("strong", { children: "Instalar" }),
						" para confirmar."
					] })
				]
			}
		},
		credits: {
			lead: "Fotos",
			via: "via Wikimedia Commons",
			photos: [
				"Talhões do pampa vistos do avião, Murray Foubister",
				"Plantação de soja na Argentina, Alfonso",
				"Girassol do pampa, Emilio Küffer",
				"Colheita de soja, Clasonsf"
			]
		},
		footer: {
			email: "E-mail",
			emailAria: "Enviar e-mail para inforindeplus@gmail.com",
			instagram: "Instagram",
			instagramAria: "Abrir o Instagram da Rinde Plus",
			whatsapp: "WhatsApp",
			whatsappAria: "Abrir conversa no WhatsApp",
			officeAria: "Ver localização no Google Maps",
			rights: "Todos os direitos reservados.",
			made: "Feito com dados e critério agronômico",
			legalNav: "Informações legais",
			privacy: "Política de privacidade"
		}
	}
};
var I18nContext = createContext({
	locale: "es",
	dict: es
});
var I18nProvider = ({ locale = "es", children }) => {
	const valid = LOCALES.includes(locale) ? locale : "es";
	return /* @__PURE__ */ jsx(I18nContext.Provider, {
		value: {
			locale: valid,
			dict: DICTIONARIES[valid]
		},
		children
	});
};
var conIdioma = (Component) => {
	const ConIdioma = ({ lang, ...props }) => /* @__PURE__ */ jsx(I18nProvider, {
		locale: lang,
		children: /* @__PURE__ */ jsx(Component, { ...props })
	});
	ConIdioma.displayName = `ConIdioma(${Component.displayName || Component.name})`;
	return ConIdioma;
};
var useI18n = () => useContext(I18nContext);
//#endregion
//#region src/assets/rindeplus-r.webp
var rindeplus_r_default = new Proxy({
	"src": "/assets/rindeplus-r.BoL0cDUT.webp",
	"width": 51,
	"height": 48,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-r.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-r.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/rindeplus-r.webp");
	}
	return target[name];
} });
//#endregion
//#region src/components/ChatIa.jsx
var ChatIa = ({ compacto = false }) => {
	const t = useI18n().dict.chatIa;
	const lotes = compacto ? t.lotes.slice(0, 1) : t.lotes;
	return /* @__PURE__ */ jsxs("div", {
		className: `rp-chat ${compacto ? "rp-chat--compacto" : ""}`,
		role: compacto ? void 0 : "img",
		"aria-label": compacto ? void 0 : t.aria,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "rp-chat__hilo",
			children: [/* @__PURE__ */ jsx("p", {
				className: "rp-chat__usuario",
				children: t.pregunta
			}), /* @__PURE__ */ jsxs("div", {
				className: "rp-chat__ia",
				children: [
					/* @__PURE__ */ jsxs("p", {
						className: "rp-chat__herramienta",
						children: [
							/* @__PURE__ */ jsx("img", {
								src: urlDe(rindeplus_r_default),
								alt: "",
								width: "14",
								height: "13"
							}),
							/* @__PURE__ */ jsx("span", { children: t.herramienta }),
							/* @__PURE__ */ jsx(PiCaretRight, { "aria-hidden": "true" })
						]
					}),
					/* @__PURE__ */ jsx("p", { children: t.respuesta }),
					/* @__PURE__ */ jsx("ul", { children: lotes.map((l) => /* @__PURE__ */ jsxs("li", { children: [
						/* @__PURE__ */ jsx("strong", { children: l.nombre }),
						": ",
						l.texto
					] }, l.nombre)) }),
					!compacto && /* @__PURE__ */ jsx("p", { children: t.cierre })
				]
			})]
		}), !compacto && /* @__PURE__ */ jsxs("div", {
			className: "rp-chat__caja",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ jsx("span", { children: t.composer }), /* @__PURE__ */ jsx("span", {
				className: "rp-chat__enviar",
				title: t.enviar,
				children: /* @__PURE__ */ jsx(PiArrowUpBold, {})
			})]
		})]
	});
};
//#endregion
//#region src/components/Header.jsx
var HIDE_DISTANCE = 120;
var SHOW_DISTANCE = 120;
var TOP_ZONE = 160;
var ABRIR_MS = 90;
var CERRAR_MS = 180;
var CAMBIAR_MS = 220;
var GIRO_RUEDA_MIN = 50;
var PAUSA_RUEDA_MS = 150;
var DESTINOS = {
	campania: {
		seccion: "funcionalidades",
		icono: PiCalendarCheck
	},
	herramientas: {
		ruta: HERRAMIENTAS_PATH,
		icono: PiSquaresFour
	},
	ia: {
		ruta: IA_PATH,
		icono: PiSparkle
	},
	impacto: {
		seccion: "impacto",
		icono: PiChartLineUp
	},
	guia: {
		ruta: GUIA_PATH,
		icono: PiBookOpenText
	},
	educacion: {
		ruta: EDUCACION_PATH,
		icono: PiGraduationCap
	},
	instalar: {
		seccion: "instalar",
		icono: PiDeviceMobile
	},
	beneficios: {
		seccion: "beneficios",
		icono: PiStar
	},
	nosotros: {
		ruta: NOSOTROS_PATH,
		icono: PiUsersThree
	}
};
var Icono = ({ clave }) => {
	const I = DESTINOS[clave].icono;
	return /* @__PURE__ */ jsx(I, { "aria-hidden": "true" });
};
var MENU_DE_PAGINA = {
	producto: [IA_PATH],
	herramientas: [HERRAMIENTAS_PATH],
	recursos: [GUIA_PATH, EDUCACION_PATH]
};
var guardarPosicion = (destino) => {
	const secciones = [...document.querySelectorAll("section[id], footer[id]")];
	let actual = null;
	for (const el of secciones) if (el.getBoundingClientRect().top <= 0) actual = el;
	try {
		if (!actual) {
			sessionStorage.removeItem("rp-idioma-scroll");
			return;
		}
		const r = actual.getBoundingClientRect();
		const proporcion = r.height ? Math.min(1, -r.top / r.height) : 0;
		sessionStorage.setItem("rp-idioma-scroll", JSON.stringify({
			destino,
			id: actual.id,
			proporcion
		}));
	} catch {}
};
var Header = ({ rutas = HOME_PATH, inicio = "" }) => {
	const { locale, dict } = useI18n();
	const t = dict.header;
	const { theme, toggleTheme } = useRpTheme();
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isHidden, setIsHidden] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const [sobreOscuro, setSobreOscuro] = useState(false);
	const [isLangOpen, setIsLangOpen] = useState(false);
	const [panel, setPanel] = useState(null);
	const headerRef = useRef(null);
	const langRef = useRef(null);
	const temporizador = useRef(0);
	const navegando = useRef(false);
	const finNavegar = useRef(0);
	const aqui = rutas[locale];
	const enPagina = (paths) => paths.some((p) => p[locale] === aqui);
	const href = (clave) => {
		const d = DESTINOS[clave];
		return d.ruta ? d.ruta[locale] : `${inicio}#${d.seccion}`;
	};
	const programar = useCallback((fn, ms) => {
		window.clearTimeout(temporizador.current);
		temporizador.current = window.setTimeout(fn, ms);
	}, []);
	const cerrarPanel = useCallback(() => {
		window.clearTimeout(temporizador.current);
		setPanel(null);
	}, []);
	useEffect(() => () => window.clearTimeout(temporizador.current), []);
	const alEntrar = (nombre) => (event) => {
		if (event.pointerType !== "mouse") return;
		if (panel === nombre) {
			window.clearTimeout(temporizador.current);
			return;
		}
		programar(() => setPanel(nombre), panel ? CAMBIAR_MS : ABRIR_MS);
	};
	const alSalir = (event) => {
		if (event.pointerType !== "mouse") return;
		programar(() => setPanel(null), CERRAR_MS);
	};
	const alQuedarse = () => window.clearTimeout(temporizador.current);
	const panelRef = useRef(null);
	const [posPanel, setPosPanel] = useState(12);
	useLayoutEffect(() => {
		if (!panel) return void 0;
		const ubicar = () => {
			const boton = document.getElementById(`header-btn-${panel}`);
			const caja = panelRef.current;
			if (!boton || !caja) return;
			const b = boton.getBoundingClientRect();
			const margen = 12;
			const x = Math.max(margen, Math.min(b.left - 8, window.innerWidth - caja.offsetWidth - margen));
			setPosPanel(x);
		};
		ubicar();
		window.addEventListener("resize", ubicar);
		return () => window.removeEventListener("resize", ubicar);
	}, [panel]);
	useEffect(() => {
		if (!panel) return void 0;
		const handleKey = (event) => {
			if (event.key !== "Escape") return;
			document.getElementById(`header-btn-${panel}`)?.focus();
			cerrarPanel();
		};
		const handlePointerDown = (event) => {
			if (headerRef.current && !headerRef.current.contains(event.target)) cerrarPanel();
		};
		document.addEventListener("keydown", handleKey);
		document.addEventListener("pointerdown", handlePointerDown);
		return () => {
			document.removeEventListener("keydown", handleKey);
			document.removeEventListener("pointerdown", handlePointerDown);
		};
	}, [panel, cerrarPanel]);
	useEffect(() => {
		if (!isMenuOpen) return void 0;
		const handlePointerDown = (event) => {
			if (headerRef.current && !headerRef.current.contains(event.target)) setIsMenuOpen(false);
		};
		const handleKey = (event) => {
			if (event.key === "Escape") setIsMenuOpen(false);
		};
		document.addEventListener("pointerdown", handlePointerDown);
		document.addEventListener("keydown", handleKey);
		return () => {
			document.removeEventListener("pointerdown", handlePointerDown);
			document.removeEventListener("keydown", handleKey);
		};
	}, [isMenuOpen]);
	useEffect(() => {
		if (!isLangOpen) return void 0;
		const handlePointerDown = (event) => {
			if (langRef.current && !langRef.current.contains(event.target)) setIsLangOpen(false);
		};
		const handleKey = (event) => {
			if (event.key === "Escape") setIsLangOpen(false);
		};
		document.addEventListener("pointerdown", handlePointerDown);
		document.addEventListener("keydown", handleKey);
		return () => {
			document.removeEventListener("pointerdown", handlePointerDown);
			document.removeEventListener("keydown", handleKey);
		};
	}, [isLangOpen]);
	useEffect(() => {
		document.documentElement.classList.toggle("rp-header-oculto", isHidden && !isMenuOpen);
	}, [isHidden, isMenuOpen]);
	useEffect(() => {
		let lastY = window.scrollY;
		let anchorY = lastY;
		let direction = 0;
		let ticking = false;
		const update = () => {
			const y = window.scrollY;
			setIsScrolled(y > 8);
			const alto = headerRef.current?.offsetHeight ?? 64;
			document.documentElement.style.setProperty("--alto-header", `${alto}px`);
			setSobreOscuro([...document.querySelectorAll("[data-fondo-oscuro]")].some((el) => {
				const r = el.getBoundingClientRect();
				return r.top < alto && r.bottom > 0;
			}));
			if (navegando.current) {
				direction = 0;
				anchorY = y;
				lastY = y;
				ticking = false;
				window.clearTimeout(finNavegar.current);
				finNavegar.current = window.setTimeout(() => {
					navegando.current = false;
				}, 200);
				return;
			}
			const nextDirection = Math.sign(y - lastY);
			if (nextDirection !== 0 && nextDirection !== direction) {
				direction = nextDirection;
				anchorY = lastY;
			}
			const travelled = Math.abs(y - anchorY);
			if (y < TOP_ZONE) setIsHidden(false);
			else if (direction > 0 && travelled >= HIDE_DISTANCE) {
				setIsHidden(true);
				setPanel(null);
			} else if (direction < 0 && travelled >= SHOW_DISTANCE) setIsHidden(false);
			lastY = y;
			ticking = false;
		};
		const handleScroll = () => {
			if (ticking) return;
			ticking = true;
			window.requestAnimationFrame(update);
		};
		const scrollPropio = () => {
			navegando.current = true;
			window.clearTimeout(finNavegar.current);
			finNavegar.current = window.setTimeout(() => {
				navegando.current = false;
			}, 300);
		};
		let ultimaRueda = 0;
		const handleWheel = (event) => {
			const ahora = event.timeStamp;
			const aislado = ahora - ultimaRueda > PAUSA_RUEDA_MS;
			ultimaRueda = ahora;
			if (event.deltaY >= 0 || !aislado || navegando.current) return;
			if (!(event.deltaMode !== 0 || Math.abs(event.deltaY) >= GIRO_RUEDA_MIN) || window.scrollY < TOP_ZONE) return;
			direction = -1;
			anchorY = window.scrollY;
			setIsHidden(false);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("resize", handleScroll, { passive: true });
		window.addEventListener("rp:scroll-propio", scrollPropio);
		window.addEventListener("wheel", handleWheel, { passive: true });
		update();
		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleScroll);
			window.removeEventListener("rp:scroll-propio", scrollPropio);
			window.removeEventListener("wheel", handleWheel);
			window.clearTimeout(finNavegar.current);
		};
	}, []);
	const elegirIdioma = (event, code) => {
		setIsLangOpen(false);
		setIsMenuOpen(false);
		if (code === locale) {
			event.preventDefault();
			return;
		}
		guardarPosicion(rutas[code]);
	};
	const irA = (event, seccion) => {
		setIsMenuOpen(false);
		cerrarPanel();
		if (!seccion) return;
		const destino = document.getElementById(seccion);
		if (!destino) return;
		event.preventDefault();
		setIsHidden(false);
		navegando.current = true;
		window.clearTimeout(finNavegar.current);
		finNavegar.current = window.setTimeout(() => {
			navegando.current = false;
		}, 1e3);
		destino.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
		window.history.replaceState(null, "", `#${seccion}`);
	};
	const enlace = (clave, className, contenido) => {
		const d = DESTINOS[clave];
		const actual = d.ruta && d.ruta[locale] === aqui;
		return /* @__PURE__ */ jsx("a", {
			href: href(clave),
			className,
			"aria-current": actual ? "page" : void 0,
			onClick: (event) => irA(event, d.seccion),
			children: contenido
		}, clave);
	};
	const tp = t.paneles.producto;
	const tr = t.paneles.recursos;
	const tc = t.paneles.contacto;
	const grupos = dict.paginas.herramientas.grupos;
	const guia = dict.paginas.guia;
	const educacion = dict.paginas.educacion;
	const momentos = educacion.momentos.map((m) => ({
		...m,
		primero: educacion.lecciones.find((l) => l.momento === m.id)
	})).filter((m) => m.primero);
	const cabecera = (href, texto) => /* @__PURE__ */ jsxs("a", {
		className: "header-panel__ir",
		href,
		onClick: cerrarPanel,
		children: [texto, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
	});
	const fila = (href, titulo, texto, key = href) => /* @__PURE__ */ jsxs("a", {
		className: "header-panel__fila",
		href,
		onClick: cerrarPanel,
		children: [/* @__PURE__ */ jsx("span", {
			className: "header-panel__fila-titulo",
			children: titulo
		}), texto && /* @__PURE__ */ jsx("span", {
			className: "header-panel__fila-texto",
			children: texto
		})]
	}, key);
	const [mailCopiado, setMailCopiado] = useState(false);
	const copiarMail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setMailCopiado(true);
			window.setTimeout(() => setMailCopiado(false), 1600);
		} catch {}
	};
	const disparador = (nombre, label, clase = "") => /* @__PURE__ */ jsxs("button", {
		type: "button",
		id: `header-btn-${nombre}`,
		className: `menu-item menu-item--menu ${clase} ${MENU_DE_PAGINA[nombre] && enPagina(MENU_DE_PAGINA[nombre]) ? "menu-item--active" : ""}`,
		"aria-expanded": panel === nombre,
		"aria-controls": `header-panel-${nombre}`,
		onClick: () => setPanel((p) => p === nombre ? null : nombre),
		onPointerEnter: alEntrar(nombre),
		onPointerLeave: alSalir,
		children: [label, /* @__PURE__ */ jsx(PiCaretDown, {
			className: "menu-item__caret",
			"aria-hidden": "true"
		})]
	});
	const nosotrosActual = NOSOTROS_PATH[locale] === aqui;
	return /* @__PURE__ */ jsx("header", {
		ref: headerRef,
		className: `header ${isMenuOpen ? "header--menu-open" : ""} ${isHidden && !isMenuOpen ? "header--hidden" : ""} ${isScrolled ? "header--scrolled" : ""} ${sobreOscuro ? "header--sobre-oscuro" : ""} ${panel ? "header--panel" : ""}`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "header-content",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: `${inicio}#top`,
					className: "header-logo",
					"aria-label": t.logoAlt,
					onClick: () => {
						setIsMenuOpen(false);
						cerrarPanel();
					},
					children: [/* @__PURE__ */ jsx("img", {
						src: urlDe(rindeplus_logo_light_default),
						alt: t.logoAlt,
						width: "344",
						height: "121",
						fetchPriority: "high",
						className: "logo-image logo-image--light"
					}), /* @__PURE__ */ jsx("img", {
						src: urlDe(rindeplus_logo_dark_default),
						alt: "",
						"aria-hidden": "true",
						width: "344",
						height: "121",
						fetchPriority: "high",
						className: "logo-image logo-image--dark"
					})]
				}),
				/* @__PURE__ */ jsxs("nav", {
					className: "header-menus",
					"aria-label": [
						t.nav.producto,
						t.nav.herramientas,
						t.nav.recursos
					].join(", "),
					children: [
						disparador("producto", t.nav.producto),
						disparador("herramientas", t.nav.herramientas),
						disparador("recursos", t.nav.recursos),
						/* @__PURE__ */ jsx("a", {
							href: NOSOTROS_PATH[locale],
							className: `menu-item ${nosotrosActual ? "menu-item--active" : ""}`,
							"aria-current": nosotrosActual ? "page" : void 0,
							children: t.nav.about
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					ref: panelRef,
					className: `header-panel ${panel ? "header-panel--abierto" : ""}`,
					style: { "--panel-x": `${posPanel}px` },
					onPointerEnter: (e) => e.pointerType === "mouse" && alQuedarse(),
					onPointerLeave: alSalir,
					children: [
						/* @__PURE__ */ jsxs("div", {
							id: "header-panel-producto",
							className: "header-panel__contenido header-panel__contenido--producto",
							hidden: panel !== "producto",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "header-panel__columna",
								children: [cabecera(`${HOME_PATH[locale]}#top`, tp.inicio.titulo), [
									"impacto",
									"campania",
									"beneficios"
								].map((clave) => enlace(clave, "header-panel__fila", /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("span", {
									className: "header-panel__fila-titulo",
									children: tp.inicio.items[clave].titulo
								}), /* @__PURE__ */ jsx("span", {
									className: "header-panel__fila-texto",
									children: tp.inicio.items[clave].texto
								})] })))]
							}), enlace("ia", "header-panel__destacado", /* @__PURE__ */ jsxs(Fragment$1, { children: [
								/* @__PURE__ */ jsx("span", {
									className: "header-panel__destacado-titulo",
									children: tp.ia.titulo
								}),
								/* @__PURE__ */ jsx("span", {
									className: "header-panel__destacado-texto",
									children: tp.ia.texto
								}),
								/* @__PURE__ */ jsx("span", {
									className: "header-panel__destacado-visual",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx(ChatIa, { compacto: true })
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "header-panel__pie",
									children: [tp.ia.cta, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
								})
							] }))]
						}),
						/* @__PURE__ */ jsxs("div", {
							id: "header-panel-herramientas",
							className: "header-panel__contenido header-panel__contenido--herramientas",
							hidden: panel !== "herramientas",
							children: [/* @__PURE__ */ jsx("div", {
								className: "header-panel__arriba",
								children: cabecera(HERRAMIENTAS_PATH[locale], t.paneles.herramientas.ver)
							}), grupos.map((g) => fila(`${HERRAMIENTAS_PATH[locale]}#${g.id}`, g.titulo, g.resumen))]
						}),
						/* @__PURE__ */ jsxs("div", {
							id: "header-panel-recursos",
							className: "header-panel__contenido header-panel__contenido--recursos",
							hidden: panel !== "recursos",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "header-panel__columna",
								children: [
									cabecera(GUIA_PATH[locale], tr.guia.titulo),
									[
										"pasos",
										"tutoriales",
										"ayuda"
									].map((id) => fila(`${GUIA_PATH[locale]}#${id}`, guia.secciones[id])),
									enlace("instalar", "header-panel__fila", /* @__PURE__ */ jsx("span", {
										className: "header-panel__fila-titulo",
										children: tr.guia.instalar
									}))
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "header-panel__columna",
								children: [cabecera(EDUCACION_PATH[locale], tr.educacion.titulo), momentos.map((m) => fila(`${EDUCACION_PATH[locale]}#${m.primero.id}`, m.nombre, null, m.id))]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							id: "header-panel-contacto",
							className: "header-panel__contenido header-panel__contenido--contacto",
							hidden: panel !== "contacto",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "header-panel__contacto-titulo",
									children: dict.cta.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "header-panel__contacto-texto",
									children: dict.cta.hint
								}),
								/* @__PURE__ */ jsxs("a", {
									className: "header-panel__whatsapp",
									href: whatsappUrl(dict.whatsapp.message),
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: cerrarPanel,
									children: [/* @__PURE__ */ jsx(PiWhatsappLogo, { "aria-hidden": "true" }), dict.whatsapp.cta]
								}),
								/* @__PURE__ */ jsxs("ul", {
									className: "header-panel__canales",
									children: [
										/* @__PURE__ */ jsxs("li", {
											className: "header-panel__mail",
											children: [
												/* @__PURE__ */ jsx("a", {
													href: `mailto:${EMAIL}`,
													className: "header-panel__mail-icono",
													"aria-label": tc.escribir,
													title: tc.escribir,
													children: /* @__PURE__ */ jsx(PiEnvelopeSimple, { "aria-hidden": "true" })
												}),
												/* @__PURE__ */ jsx("span", {
													className: "header-panel__mail-texto",
													children: EMAIL
												}),
												/* @__PURE__ */ jsxs("button", {
													type: "button",
													className: `header-panel__copiar ${mailCopiado ? "header-panel__copiar--ok" : ""}`,
													onClick: copiarMail,
													"aria-label": mailCopiado ? tc.copiado : tc.copiar,
													title: tc.copiar,
													children: [mailCopiado ? /* @__PURE__ */ jsx(PiCheck, { "aria-hidden": "true" }) : /* @__PURE__ */ jsx(PiCopy, { "aria-hidden": "true" }), /* @__PURE__ */ jsx("span", {
														"aria-live": "polite",
														children: mailCopiado ? tc.copiado : ""
													})]
												})
											]
										}),
										/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
											href: INSTAGRAM_URL,
											target: "_blank",
											rel: "noopener noreferrer",
											children: [/* @__PURE__ */ jsx(PiInstagramLogo, { "aria-hidden": "true" }), /* @__PURE__ */ jsx("span", { children: INSTAGRAM_HANDLE })]
										}) }),
										/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
											href: MAPS_URL,
											target: "_blank",
											rel: "noopener noreferrer",
											children: [/* @__PURE__ */ jsx(PiMapPin, { "aria-hidden": "true" }), /* @__PURE__ */ jsxs("span", { children: [
												tc.oficina,
												" · ",
												ADDRESS.split(",").slice(0, 2).join(",")
											] })]
										}) })
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs("nav", {
					className: `header-nav ${isMenuOpen ? "header-nav--open" : ""}`,
					id: "header-menu",
					"aria-label": t.openMenu,
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "header-nav__grupo",
							children: t.nav.producto
						}),
						enlace("ia", "menu-item menu-item--drawer", /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Icono, { clave: "ia" }), /* @__PURE__ */ jsx("span", { children: tp.ia.titulo })] })),
						[
							"impacto",
							"campania",
							"beneficios"
						].map((clave) => enlace(clave, "menu-item menu-item--drawer", /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Icono, { clave }), /* @__PURE__ */ jsx("span", { children: tp.inicio.items[clave].titulo })] }))),
						/* @__PURE__ */ jsx("p", {
							className: "header-nav__grupo",
							children: t.nav.herramientas
						}),
						enlace("herramientas", "menu-item menu-item--drawer", /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Icono, { clave: "herramientas" }), /* @__PURE__ */ jsx("span", { children: t.paneles.herramientas.ver })] })),
						/* @__PURE__ */ jsx("p", {
							className: "header-nav__grupo",
							children: t.nav.recursos
						}),
						enlace("guia", "menu-item menu-item--drawer", /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Icono, { clave: "guia" }), /* @__PURE__ */ jsx("span", { children: tr.guia.titulo })] })),
						enlace("instalar", "menu-item menu-item--drawer", /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Icono, { clave: "instalar" }), /* @__PURE__ */ jsx("span", { children: tr.guia.instalar })] })),
						enlace("educacion", "menu-item menu-item--drawer", /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Icono, { clave: "educacion" }), /* @__PURE__ */ jsx("span", { children: tr.educacion.titulo })] })),
						enlace("nosotros", "menu-item menu-item--drawer menu-item--suelto", /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Icono, { clave: "nosotros" }), /* @__PURE__ */ jsx("span", { children: t.nav.about })] })),
						/* @__PURE__ */ jsxs("div", {
							className: "header-nav__theme",
							children: [/* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "rp-theme-switch",
								role: "switch",
								"aria-checked": theme === "dark",
								"aria-label": t.themeSwitchAria,
								onClick: toggleTheme,
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "rp-theme-switch__icon rp-theme-switch__icon--sun",
										children: /* @__PURE__ */ jsx(PiSun, {})
									}),
									/* @__PURE__ */ jsx("span", {
										className: "rp-theme-switch__icon rp-theme-switch__icon--moon",
										children: /* @__PURE__ */ jsx(PiMoon, {})
									}),
									/* @__PURE__ */ jsx("span", { className: "rp-theme-switch__knob" })
								]
							}), /* @__PURE__ */ jsx("span", {
								className: "header-nav__lang-opciones",
								role: "group",
								"aria-label": t.language,
								children: LOCALES.map((code) => /* @__PURE__ */ jsx("a", {
									href: rutas[code],
									hrefLang: code,
									lang: code,
									"aria-label": LOCALE_LABELS[code],
									"aria-current": locale === code ? "true" : void 0,
									className: "header-nav__lang-opcion",
									onClick: (event) => elegirIdioma(event, code),
									children: code.toUpperCase()
								}, code))
							})]
						}),
						/* @__PURE__ */ jsxs("a", {
							className: "header-nav__whatsapp",
							href: whatsappUrl(dict.whatsapp.message),
							target: "_blank",
							rel: "noopener noreferrer",
							onClick: () => setIsMenuOpen(false),
							children: [/* @__PURE__ */ jsx(PiWhatsappLogo, { "aria-hidden": "true" }), /* @__PURE__ */ jsx("span", { children: dict.whatsapp.cta })]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "header-actions",
					children: [
						disparador("contacto", t.nav.contact, "header-contacto"),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							className: "header-theme-toggle",
							onClick: toggleTheme,
							"aria-label": theme === "dark" ? t.toLight : t.toDark,
							title: theme === "dark" ? t.themeLight : t.themeDark,
							children: theme === "dark" ? /* @__PURE__ */ jsx(PiSun, {}) : /* @__PURE__ */ jsx(PiMoon, {})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "header-lang",
							ref: langRef,
							children: [/* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "header-lang__btn",
								"aria-haspopup": "menu",
								"aria-expanded": isLangOpen,
								"aria-label": t.language,
								onClick: () => setIsLangOpen((open) => !open),
								children: [/* @__PURE__ */ jsx("span", { children: locale.toUpperCase() }), /* @__PURE__ */ jsx(PiCaretDown, {
									className: "header-lang__caret",
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ jsx("ul", {
								className: `header-lang__menu ${isLangOpen ? "header-lang__menu--open" : ""}`,
								role: "menu",
								children: LOCALES.map((code) => /* @__PURE__ */ jsx("li", {
									role: "none",
									children: /* @__PURE__ */ jsxs("a", {
										href: rutas[code],
										hrefLang: code,
										lang: code,
										role: "menuitemradio",
										"aria-checked": locale === code,
										className: "header-lang__option",
										tabIndex: isLangOpen ? 0 : -1,
										onClick: (event) => elegirIdioma(event, code),
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "header-lang__code",
												children: code.toUpperCase()
											}),
											/* @__PURE__ */ jsx("span", { children: LOCALE_LABELS[code] }),
											locale === code && /* @__PURE__ */ jsx(PiCheck, {
												className: "header-lang__check",
												"aria-hidden": "true"
											})
										]
									})
								}, code))
							})]
						}),
						/* @__PURE__ */ jsxs("a", {
							className: "header-login",
							href: LOGIN_URL,
							"aria-label": t.loginLong,
							title: t.loginLong,
							children: [/* @__PURE__ */ jsx("span", {
								className: "header-login__texto",
								children: t.login
							}), /* @__PURE__ */ jsx(LuLogIn, { "aria-hidden": "true" })]
						})
					]
				}),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					className: `hamburger-button ${isMenuOpen ? "open" : ""}`,
					onClick: () => setIsMenuOpen((open) => !open),
					"aria-label": t.openMenu,
					"aria-expanded": isMenuOpen,
					"aria-controls": "header-menu",
					children: [
						/* @__PURE__ */ jsx("span", { className: "hamburger-line" }),
						/* @__PURE__ */ jsx("span", { className: "hamburger-line" }),
						/* @__PURE__ */ jsx("span", { className: "hamburger-line" })
					]
				})
			]
		})
	});
};
var Header_default = conIdioma(Header);
//#endregion
//#region src/data/fotos.js
var FOTOS = [
	{
		autor: "Murray Foubister",
		licencia: "CC BY-SA 2.0",
		href: "https://commons.wikimedia.org/wiki/File:Flight_from_Buenos_Aires_to_San_Carlos_de_Bariloche,_Argentina_-_mostly_flat_and_virtually_treeless_all_the_way_-_(24815628019).jpg"
	},
	{
		autor: "Alfonso",
		licencia: "CC BY-SA 3.0",
		href: "https://commons.wikimedia.org/wiki/File:Sembrado_de_soja_en_argentina.jpg"
	},
	{
		autor: "Emilio Küffer",
		licencia: "CC BY-SA 2.0",
		href: "https://commons.wikimedia.org/wiki/File:Girasol_pampeano_(44521869145).jpg"
	},
	{
		autor: "Clasonsf",
		licencia: "CC BY-SA 4.0",
		href: "https://commons.wikimedia.org/wiki/File:CosechaSoja.jpg"
	}
];
//#endregion
//#region src/components/Footer.jsx
var Footer = () => {
	const { locale, dict } = useI18n();
	const t = dict.footer;
	const waUrl = whatsappUrl(dict.whatsapp.message);
	return /* @__PURE__ */ jsx("footer", {
		className: "rp-footer",
		"data-fondo-oscuro": true,
		children: /* @__PURE__ */ jsxs("div", {
			className: "rp-footer__inner",
			children: [/* @__PURE__ */ jsx("div", {
				className: "rp-footer__main",
				children: /* @__PURE__ */ jsxs("div", {
					className: "rp-footer__marca",
					children: [/* @__PURE__ */ jsx("a", {
						className: "rp-footer__logo",
						href: "#top",
						"aria-label": dict.header.logoAlt,
						children: /* @__PURE__ */ jsx("img", {
							src: urlDe(rindeplus_logo_dark_default),
							alt: dict.header.logoAlt,
							width: "344",
							height: "121",
							loading: "lazy",
							decoding: "async"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "rp-footer__derecha",
						children: [/* @__PURE__ */ jsx("nav", {
							className: "rp-footer__legales",
							"aria-label": t.legalNav,
							children: /* @__PURE__ */ jsx("a", {
								href: PRIVACY_PATH[locale],
								children: t.privacy
							})
						}), /* @__PURE__ */ jsxs("ul", {
							className: "rp-footer__redes",
							children: [
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
									href: INSTAGRAM_URL,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": t.instagramAria,
									children: /* @__PURE__ */ jsx(PiInstagramLogo, { "aria-hidden": "true" })
								}) }),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
									href: waUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": t.whatsappAria,
									children: /* @__PURE__ */ jsx(PiWhatsappLogo, { "aria-hidden": "true" })
								}) }),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
									href: `mailto:${EMAIL}`,
									"aria-label": t.emailAria,
									children: /* @__PURE__ */ jsx(PiEnvelopeSimple, { "aria-hidden": "true" })
								}) }),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
									href: MAPS_URL,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": `${t.officeAria}: ${ADDRESS}`,
									title: ADDRESS,
									children: /* @__PURE__ */ jsx(PiMapPin, { "aria-hidden": "true" })
								}) })
							]
						})]
					})]
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "rp-footer__bottom",
				children: [/* @__PURE__ */ jsxs("p", {
					className: "rp-footer__copyright",
					children: ["© 2026 Rinde Plus. ", t.rights]
				}), /* @__PURE__ */ jsxs("p", {
					className: "rp-footer__creditos",
					children: [
						dict.credits.lead,
						":",
						" ",
						FOTOS.map((f, i) => /* @__PURE__ */ jsxs("span", { children: [i > 0 && " · ", /* @__PURE__ */ jsx("a", {
							href: f.href,
							target: "_blank",
							rel: "noopener noreferrer",
							title: `${dict.credits.photos[i]} · ${f.licencia}`,
							children: f.autor
						})] }, f.href)),
						" ",
						"(CC BY-SA",
						/* @__PURE__ */ jsxs("span", {
							className: "rp-footer__creditos-via",
							children: [", ", dict.credits.via]
						}),
						")"
					]
				})]
			})]
		})
	});
};
var Footer_default = conIdioma(Footer);
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const { noindex = false, title, description, paths = HOME_PATH, og } = Astro.props;
	const lang = idiomaDe(Astro.currentLocale);
	const { meta: metaHome } = DICTIONARIES[lang];
	const meta = {
		title: title ?? metaHome.title,
		description: description ?? metaHome.description
	};
	const esHome = paths === HOME_PATH;
	const site = Astro.site ?? new URL("https://rindeplus.com");
	const pageUrl = new URL(paths[lang], site).href;
	const ogImage = new URL(og ? `/og/rindeplus-${og}-${lang}.png` : `/og/rindeplus-${lang}.png`, site).href;
	const hreflang = noindex ? [] : [...LOCALES.map((code) => ({
		lang: HTML_LANG[code],
		href: new URL(paths[code], site).href
	})), {
		lang: "x-default",
		href: new URL(paths.es, site).href
	}];
	return renderTemplate`<html${addAttribute(HTML_LANG[lang], "lang")}><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" type="image/x-icon" href="/favicon.ico"><title>${meta.title}</title><meta name="description"${addAttribute(meta.description, "content")}>${noindex ? renderTemplate`<meta name="robots" content="noindex">` : renderTemplate`<link rel="canonical"${addAttribute(pageUrl, "href")}>`}${hreflang.map((h) => renderTemplate`<link rel="alternate"${addAttribute(h.lang, "hreflang")}${addAttribute(h.href, "href")}>`)}<meta property="og:type" content="website"><meta property="og:locale"${addAttribute(OG_LOCALE[lang], "content")}><meta property="og:site_name" content="Rinde Plus"><meta property="og:title"${addAttribute(meta.title, "content")}><meta property="og:description"${addAttribute(meta.description, "content")}><meta property="og:url"${addAttribute(pageUrl, "content")}><!-- Imagen al compartir el link (WhatsApp, LinkedIn, mail): una por
         página e idioma, 1200×630, en public/og/. --><meta property="og:image"${addAttribute(ogImage, "content")}><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"${addAttribute(meta.title, "content")}><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image"${addAttribute(ogImage, "content")}><!-- Inter (títulos y texto, como la Plataforma), alojada en el sitio
         (@font-face en src/index.css): se precarga para que el primer texto
         ya salga con ella. --><link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin><!-- Resuelve el tema antes del primer paint para evitar el flash
         claro→oscuro. Misma clave y criterio que src/hooks/useRpTheme.js. --><script>
      (function () {
        var theme = null;
        try { theme = localStorage.getItem('rp-theme'); } catch (e) {}
        if (theme !== 'light' && theme !== 'dark') {
          theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        document.documentElement.setAttribute('data-rp-theme', theme);
        // Habilita las apariciones al hacer scroll sólo con JS y movimiento
        // permitido; sin esta clase el contenido se ve de entrada.
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduce && 'IntersectionObserver' in window) {
          document.documentElement.classList.add('rp-reveal-on');
        }
      })();
    <\/script>${renderHead($$result)}</head><body class="rp-home">${renderComponent($$result, "Header", Header_default, {
		"client:load": true,
		"lang": lang,
		"rutas": paths,
		"inicio": esHome ? "" : HOME_PATH[lang],
		"client:component-hydration": "load",
		"client:component-path": "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/components/Header.jsx",
		"client:component-export": "default"
	})}<main id="contenido">${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "Footer", Footer_default, { "lang": lang })}<!-- Cambio de idioma: el selector del header guarda en qué sección y a
         qué altura de ella estaba el usuario; acá, en la página del otro
         idioma, se vuelve a ese punto (los textos miden distinto, así que se
         usa la proporción dentro de la sección). Lo que ya queda a la vista
         se muestra sin la animación de aparición. Inline: corre antes del
         primer paint y antes del observer de abajo. --><script>
      (function () {
        var dato = null;
        try {
          dato = JSON.parse(sessionStorage.getItem('rp-idioma-scroll') || 'null');
          sessionStorage.removeItem('rp-idioma-scroll');
        } catch (e) {}
        var limpiar = function (r) { return r.replace(/\\/+$/, '') || '/'; };
        if (!dato || limpiar(dato.destino) !== limpiar(location.pathname) || location.hash) return;
        var el = dato.id && document.getElementById(dato.id);
        if (!el) return;
        var r = el.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + r.top + r.height * dato.proporcion, behavior: 'instant' });
        var alto = window.innerHeight;
        document.querySelectorAll('.rp-reveal, .rp-reveal-hijos').forEach(function (n) {
          if (n.closest('astro-island')) return; // las islas se animan solas
          var b = n.getBoundingClientRect();
          if (b.top < alto && b.bottom > -alto * 0.1) n.classList.add('rp-is-visible');
        });
      })();
    <\/script><!-- Apariciones al hacer scroll de las secciones estáticas (.rp-reveal,
         estilos en HomePage.css). Las islas lo hacen con su propio hook:
         tocar su HTML antes de hidratar rompe la hidratación.
         IntersectionObserver en lugar de un listener de scroll: no fuerza
         reflows y cada bloque se anima una sola vez. -->${renderScript($$result, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts")}<!-- Llegada con ancla (por ejemplo /#contacto desde otra página): el
         navegador salta a la sección apenas carga, pero después las islas
         (Impacto, Plataforma) se hidratan y cambian de alto, y la sección
         queda corrida. Mientras la página se acomoda, cada cambio de alto
         vuelve a dejar la sección justo debajo del header; ese scroll avisa
         rp:scroll-propio, así el header no lo toma como «bajar» y no se
         esconde. Se suelta al primer gesto de la persona o a los 3 s. -->${renderScript($$result, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/layouts/BaseLayout.astro?astro&type=script&index=1&lang.ts")}</body></html>`;
}, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/layouts/BaseLayout.astro", void 0);
//#endregion
export { whatsappUrl as _, conIdioma as a, renderScript as b, GUIA_PATH as c, IA_PATH as d, NOSOTROS_PATH as f, urlDe as g, idiomaDe as h, DICTIONARIES as i, HERRAMIENTAS_PATH as l, PRIVACY_PATH as m, ChatIa as n, useI18n as o, NOVEDADES_PATH as p, rindeplus_r_default as r, EDUCACION_PATH as s, $$BaseLayout as t, HOME_PATH as u, LOGIN_URL as v, createAstro as x, rindeplus_logo_dark_default as y };
