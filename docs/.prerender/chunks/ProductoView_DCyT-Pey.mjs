import { a as renderComponent, d as renderTemplate } from "./server_0Qv-zhm7.mjs";
import { t as createComponent } from "./compiler_Bk845S7G.mjs";
import { _ as whatsappUrl, a as conIdioma, b as renderScript, c as GUIA_PATH, d as IA_PATH, g as urlDe, h as idiomaDe, i as DICTIONARIES, l as HERRAMIENTAS_PATH, n as ChatIa, o as useI18n, p as NOVEDADES_PATH, r as rindeplus_r_default, t as $$BaseLayout, u as HOME_PATH, v as LOGIN_URL, x as createAstro } from "./BaseLayout_7GO32ABn.mjs";
/* empty css                     */
import { a as AguaUtil, c as AvisoWhatsApp, d as MapaNdvi, f as Tablero, n as CtaFinal, s as AnalisisSuelo, u as Fertilizacion } from "./HomePage_bkD0453V.mjs";
import { t as SubNav_default } from "./SubNav_D6NbtGjA.mjs";
/* empty css                     */
import { PiArrowRight, PiBinoculars, PiBug, PiChartBar, PiChartLine, PiCheckBold, PiCloudSun, PiCopy, PiCurrencyDollar, PiDrop, PiDropHalf, PiEye, PiFilePdf, PiFlask, PiGauge, PiLeaf, PiMapTrifold, PiMountains, PiPencilSimple, PiPlayCircle, PiPolygon, PiSparkle, PiSprayBottle, PiTestTube, PiThermometerHot, PiTrendUp, PiWarning, PiWhatsappLogo } from "react-icons/pi";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region src/components/ProductoPages.jsx
var LogoR = () => /* @__PURE__ */ jsx("img", {
	className: "rp-logo-r",
	src: urlDe(rindeplus_r_default),
	alt: "",
	width: "17",
	height: "16"
});
var PAGINAS = {
	ia: IA_PATH,
	herramientas: HERRAMIENTAS_PATH,
	guia: GUIA_PATH,
	novedades: NOVEDADES_PATH
};
var num = (i) => String(i + 1).padStart(2, "0");
var Apertura = ({ t, children, visual }) => /* @__PURE__ */ jsxs("section", {
	className: `rp-pr-apertura ${visual ? "rp-pr-apertura--visual" : ""}`,
	id: "top",
	children: [/* @__PURE__ */ jsxs("div", {
		className: "rp-pr-apertura__texto",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "rp-kicker rp-fade-in rp-d-1",
				children: t.kicker
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "rp-pr-apertura__titulo rp-fade-in rp-d-1",
				children: t.titulo
			}),
			/* @__PURE__ */ jsx("p", {
				className: "rp-pr-apertura__lead rp-fade-in rp-d-3",
				children: t.lead
			}),
			children && /* @__PURE__ */ jsx("div", {
				className: "rp-pr-apertura__ctas rp-fade-in rp-d-4",
				children
			})
		]
	}), visual && /* @__PURE__ */ jsx("div", {
		className: "rp-pr-apertura__visual rp-fade-in rp-d-3",
		children: visual
	})]
});
var Encabezado = ({ titulo, bajada, id }) => /* @__PURE__ */ jsxs("header", {
	className: "rp-pr-encabezado",
	children: [/* @__PURE__ */ jsx("h2", {
		className: "rp-ab-h2",
		id,
		children: titulo
	}), bajada && /* @__PURE__ */ jsx("p", {
		className: "rp-ab-bajada",
		children: bajada
	})]
});
var IaSection = () => {
	const { dict } = useI18n();
	const t = dict.paginas.ia;
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs(Apertura, {
			t,
			visual: /* @__PURE__ */ jsx(ChatIa, {}),
			children: [/* @__PURE__ */ jsxs("a", {
				className: "rp-boton rp-boton--primario",
				href: "#conectar",
				children: [t.ctaConectar, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
			}), /* @__PURE__ */ jsxs("a", {
				className: "rp-boton rp-boton--secundario",
				href: whatsappUrl(dict.whatsapp.message),
				target: "_blank",
				rel: "noopener noreferrer",
				children: [/* @__PURE__ */ jsx(PiWhatsappLogo, { "aria-hidden": "true" }), t.ctaHablar]
			})]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "rp-pr-bloque rp-pr-que rp-reveal",
			id: "que",
			"aria-labelledby": "que-titulo",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "rp-ab-h2",
				id: "que-titulo",
				children: t.que.titulo
			}), /* @__PURE__ */ jsxs("div", {
				className: "rp-pr-que__texto",
				children: [t.que.parrafos.map((p) => /* @__PURE__ */ jsx("p", { children: p }, p)), /* @__PURE__ */ jsxs("p", {
					className: "rp-pr-que__clientes",
					children: [/* @__PURE__ */ jsx("span", { children: t.que.clientes }), t.conectar.clientes.map((c) => /* @__PURE__ */ jsx("span", {
						className: "rp-pr-chip",
						children: c.nombre
					}, c.nombre))]
				})]
			})]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "rp-pr-bloque",
			id: "ejemplos",
			"aria-labelledby": "ejemplos-titulo",
			children: [/* @__PURE__ */ jsx(Encabezado, {
				id: "ejemplos-titulo",
				titulo: t.ejemplos.titulo,
				bajada: t.ejemplos.bajada
			}), /* @__PURE__ */ jsx("ul", {
				className: "rp-pr-ejemplos rp-reveal-hijos",
				children: t.ejemplos.items.map((e, i) => /* @__PURE__ */ jsxs("li", {
					className: "rp-pr-ejemplo rp-pr-tono--azul",
					style: { "--i": i },
					children: [/* @__PURE__ */ jsx("p", {
						className: "rp-pr-ejemplo__pregunta",
						children: e.pregunta
					}), /* @__PURE__ */ jsxs("p", {
						className: "rp-pr-ejemplo__usa",
						children: [/* @__PURE__ */ jsx(LogoR, {}), e.usa]
					})]
				}, e.pregunta))
			})]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "rp-pr-bloque",
			id: "puede",
			"aria-labelledby": "puede-titulo",
			children: [/* @__PURE__ */ jsx(Encabezado, {
				id: "puede-titulo",
				titulo: t.puede.titulo
			}), /* @__PURE__ */ jsx("div", {
				className: "rp-pr-puede",
				children: [t.puede.consultar, t.puede.cargar].map((d, i) => {
					return /* @__PURE__ */ jsxs("article", {
						className: `rp-pr-puede__bloque rp-pr-tono--azul rp-reveal`,
						children: [
							/* @__PURE__ */ jsxs("h3", {
								className: "rp-pr-puede__titulo",
								children: [/* @__PURE__ */ jsx(i === 0 ? PiEye : PiPencilSimple, { "aria-hidden": "true" }), d.titulo]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "rp-pr-puede__nota",
								children: d.texto
							}),
							/* @__PURE__ */ jsx("ul", {
								className: "rp-pr-puede__lista",
								children: d.items.map((item) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx(PiCheckBold, { "aria-hidden": "true" }), item] }, item))
							})
						]
					}, d.titulo);
				})
			})]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "rp-pr-bloque",
			id: "conectar",
			"aria-labelledby": "conectar-titulo",
			children: [/* @__PURE__ */ jsx(Encabezado, {
				id: "conectar-titulo",
				titulo: t.conectar.titulo,
				bajada: t.conectar.bajada
			}), /* @__PURE__ */ jsxs("div", {
				className: "rp-pr-conectar",
				children: [/* @__PURE__ */ jsx("ol", {
					className: "rp-pr-pasos rp-pr-pasos--3",
					children: t.conectar.pasos.map((p, i) => /* @__PURE__ */ jsxs("li", {
						className: "rp-pr-paso rp-reveal",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "rp-pr-paso__num",
								children: num(i)
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "rp-pr-paso__titulo",
								children: p.titulo
							}),
							/* @__PURE__ */ jsx("p", {
								className: "rp-pr-paso__texto",
								children: p.texto
							}),
							i === 0 && /* @__PURE__ */ jsxs("div", {
								className: "rp-pr-url",
								children: [/* @__PURE__ */ jsx("code", { children: t.conectar.url }), /* @__PURE__ */ jsxs("button", {
									type: "button",
									className: "rp-pr-url__copiar",
									"data-copiar": t.conectar.url,
									"data-copiado": t.conectar.copiado,
									children: [/* @__PURE__ */ jsx(PiCopy, { "aria-hidden": "true" }), /* @__PURE__ */ jsx("span", { children: t.conectar.copiar })]
								})]
							})
						]
					}, p.titulo))
				}), /* @__PURE__ */ jsxs("div", {
					className: "rp-pr-clientes rp-reveal",
					children: [t.conectar.clientes.map((c) => /* @__PURE__ */ jsxs("div", {
						className: "rp-pr-cliente",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "rp-pr-cliente__nombre",
							children: c.nombre
						}), /* @__PURE__ */ jsx("p", {
							className: "rp-pr-cliente__texto",
							children: c.texto
						})]
					}, c.nombre)), /* @__PURE__ */ jsxs("p", {
						className: "rp-pr-clientes__nota",
						children: [/* @__PURE__ */ jsx(PiPlayCircle, { "aria-hidden": "true" }), t.conectar.tutoriales]
					})]
				})]
			})]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "rp-pr-bloque",
			id: "seguridad",
			"aria-labelledby": "seguridad-titulo",
			children: [/* @__PURE__ */ jsx(Encabezado, {
				id: "seguridad-titulo",
				titulo: t.seguridad.titulo
			}), /* @__PURE__ */ jsx("ul", {
				className: "rp-pr-filas rp-reveal",
				children: t.seguridad.items.map((s) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("h3", { children: s.titulo }), /* @__PURE__ */ jsx("p", { children: s.texto })] }, s.titulo))
			})]
		})
	] });
};
var ICONOS_HERRAMIENTAS = {
	clima: PiCloudSun,
	agua: PiDrop,
	riego: PiDropHalf,
	calor: PiThermometerHot,
	suelo: PiMountains,
	laboratorio: PiTestTube,
	enmienda: PiFlask,
	herbicida: PiSprayBottle,
	ambientes: PiPolygon,
	satelite: PiMapTrifold,
	monitoreo: PiBinoculars,
	adversidad: PiBug,
	vigia: PiLeaf,
	dosis: PiGauge,
	curva: PiChartLine,
	brecha: PiChartBar,
	margen: PiCurrencyDollar,
	alerta: PiWarning,
	whatsapp: PiWhatsappLogo,
	informe: PiFilePdf,
	ia: PiSparkle
};
var GRUPOS_HERRAMIENTAS = {
	"clima-agua": {
		tono: "azul",
		Pieza: AguaUtil
	},
	suelo: {
		tono: "tierra",
		Pieza: AnalisisSuelo
	},
	cultivo: {
		tono: "verde",
		Pieza: MapaNdvi
	},
	"nutricion-margen": {
		tono: "amarillo",
		Pieza: Fertilizacion
	},
	avisos: {
		tono: "naranja",
		Pieza: AvisoWhatsApp
	}
};
var HerramientasSection = () => {
	const { locale, dict } = useI18n();
	const t = dict.paginas.herramientas;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Apertura, {
		t,
		visual: /* @__PURE__ */ jsx(Tablero, { activa: true })
	}), t.grupos.map((g) => {
		const { tono, Pieza } = GRUPOS_HERRAMIENTAS[g.id] ?? {
			tono: "azul",
			Pieza: null
		};
		return /* @__PURE__ */ jsx("section", {
			className: "rp-pr-bloque rp-pr-grupo",
			id: g.id,
			"aria-labelledby": `${g.id}-titulo`,
			children: /* @__PURE__ */ jsxs("div", {
				className: `rp-pr-grupo__caja rp-pr-tono--${tono} rp-reveal`,
				children: [/* @__PURE__ */ jsxs("div", {
					className: "rp-pr-grupo__lado",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "rp-pr-grupo__titulo",
							id: `${g.id}-titulo`,
							children: g.titulo
						}),
						/* @__PURE__ */ jsx("p", {
							className: "rp-pr-grupo__resumen",
							children: g.resumen
						}),
						Pieza && /* @__PURE__ */ jsx("div", {
							className: "rp-pr-grupo__pieza",
							children: /* @__PURE__ */ jsx(Pieza, {})
						})
					]
				}), /* @__PURE__ */ jsx("ul", {
					className: "rp-pr-grupo__lista rp-reveal-hijos",
					children: g.items.map((h, i) => {
						const Icono = ICONOS_HERRAMIENTAS[h.icono] ?? PiTrendUp;
						const contenido = /* @__PURE__ */ jsxs(Fragment, { children: [
							/* @__PURE__ */ jsxs("h3", {
								className: "rp-pr-tarjeta__titulo",
								children: [/* @__PURE__ */ jsx(Icono, { "aria-hidden": "true" }), h.titulo]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "rp-pr-tarjeta__texto",
								children: h.texto
							}),
							h.pagina && /* @__PURE__ */ jsxs("span", {
								className: "rp-destacado__mas",
								children: [t.verMas, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
							})
						] });
						return /* @__PURE__ */ jsx("li", {
							style: { "--i": i },
							children: h.pagina ? /* @__PURE__ */ jsx("a", {
								className: "rp-pr-tarjeta rp-pr-tarjeta--enlace",
								href: PAGINAS[h.pagina][locale],
								children: contenido
							}) : /* @__PURE__ */ jsx("div", {
								className: "rp-pr-tarjeta",
								children: contenido
							})
						}, h.titulo);
					})
				})]
			})
		}, g.id);
	})] });
};
var GuiaSection = () => {
	const { locale, dict } = useI18n();
	const t = dict.paginas.guia;
	const enlaceDe = (clave) => clave === "instalar" ? `${HOME_PATH[locale]}#instalar` : PAGINAS[clave]?.[locale];
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Apertura, {
			t,
			children: /* @__PURE__ */ jsxs("a", {
				className: "rp-boton rp-boton--primario",
				href: LOGIN_URL,
				children: [t.tutoriales.ingresar, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
			})
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "rp-pr-bloque rp-pr-recorrido",
			id: "pasos",
			"aria-labelledby": "pasos-titulo",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "rp-pr-recorrido__lado rp-reveal",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "rp-ab-h2",
						id: "pasos-titulo",
						children: t.pasosTitulo
					}),
					/* @__PURE__ */ jsx("p", {
						className: "rp-pr-recorrido__bajada",
						children: t.pasosBajada
					}),
					/* @__PURE__ */ jsxs("a", {
						className: "rp-boton rp-boton--secundario",
						href: LOGIN_URL,
						children: [t.tutoriales.ingresar, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
					})
				]
			}), /* @__PURE__ */ jsx("ol", {
				className: "rp-pr-recorrido__lista",
				children: t.pasos.map((p, i) => /* @__PURE__ */ jsxs("li", {
					className: "rp-pr-recorrido__paso rp-reveal",
					children: [/* @__PURE__ */ jsx("span", {
						className: "rp-pr-recorrido__num",
						"aria-hidden": "true",
						children: i + 1
					}), /* @__PURE__ */ jsxs("div", {
						className: "rp-pr-recorrido__cuerpo",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "rp-pr-recorrido__titulo",
								children: p.titulo
							}),
							/* @__PURE__ */ jsx("p", {
								className: "rp-pr-recorrido__texto",
								children: p.texto
							}),
							p.enlace && /* @__PURE__ */ jsxs("a", {
								className: "rp-destacado__mas",
								href: enlaceDe(p.enlace),
								children: [p.enlace === "ia" ? dict.paginas.ia.kicker : dict.header.paneles.recursos.guia.instalar, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
							})
						]
					})]
				}, p.titulo))
			})]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "rp-pr-bloque rp-pr-dos",
			id: "ayuda",
			"aria-label": t.secciones.ayuda,
			children: [/* @__PURE__ */ jsxs("article", {
				className: "rp-pr-tarjeta rp-pr-tarjeta--grande rp-reveal",
				id: "tutoriales",
				children: [
					/* @__PURE__ */ jsxs("h2", {
						className: "rp-pr-tarjeta__titulo",
						children: [/* @__PURE__ */ jsx(PiPlayCircle, { "aria-hidden": "true" }), t.tutoriales.titulo]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "rp-pr-tarjeta__texto",
						children: t.tutoriales.texto
					}),
					/* @__PURE__ */ jsxs("a", {
						className: "rp-boton rp-boton--secundario",
						href: LOGIN_URL,
						children: [t.tutoriales.ingresar, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
					})
				]
			}), /* @__PURE__ */ jsxs("article", {
				className: "rp-pr-tarjeta rp-pr-tarjeta--grande rp-reveal",
				children: [
					/* @__PURE__ */ jsxs("h2", {
						className: "rp-pr-tarjeta__titulo",
						children: [/* @__PURE__ */ jsx(PiWhatsappLogo, { "aria-hidden": "true" }), t.ayuda.titulo]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "rp-pr-tarjeta__texto",
						children: t.ayuda.texto
					}),
					/* @__PURE__ */ jsxs("a", {
						className: "rp-boton rp-boton--secundario",
						href: whatsappUrl(dict.whatsapp.message),
						target: "_blank",
						rel: "noopener noreferrer",
						children: [t.ayuda.cta, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
					})
				]
			})]
		})
	] });
};
var HTML_LANG = {
	es: "es-AR",
	en: "en-US",
	pt: "pt-BR"
};
var NovedadesSection = () => {
	const { locale, dict } = useI18n();
	const t = dict.paginas.novedades;
	const fecha = new Intl.DateTimeFormat(HTML_LANG[locale], {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC"
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Apertura, { t }), /* @__PURE__ */ jsx("section", {
		className: "rp-pr-bloque",
		"aria-label": t.titulo,
		children: /* @__PURE__ */ jsx("ol", {
			className: "rp-pr-novedades",
			children: t.entradas.map((n) => /* @__PURE__ */ jsxs("li", {
				className: "rp-pr-novedad rp-reveal",
				children: [/* @__PURE__ */ jsx("time", {
					className: "rp-pr-novedad__fecha",
					dateTime: n.fecha,
					children: fecha.format(new Date(n.fecha))
				}), /* @__PURE__ */ jsxs("article", {
					className: "rp-pr-novedad__cuerpo",
					children: [
						/* @__PURE__ */ jsxs("p", {
							className: "rp-pr-novedad__meta",
							children: [/* @__PURE__ */ jsx("span", {
								className: `rp-pr-tipo rp-pr-tipo--${n.tipo}`,
								children: t.tipos[n.tipo]
							}), /* @__PURE__ */ jsx("span", { children: n.area })]
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "rp-pr-novedad__titulo",
							children: n.titulo
						}),
						/* @__PURE__ */ jsx("p", {
							className: "rp-pr-novedad__texto",
							children: n.texto
						}),
						n.pagina && /* @__PURE__ */ jsxs("a", {
							className: "rp-destacado__mas",
							href: PAGINAS[n.pagina][locale],
							children: [t.ver, /* @__PURE__ */ jsx(PiArrowRight, { "aria-hidden": "true" })]
						})
					]
				})]
			}, `${n.fecha}-${n.titulo}`))
		})
	})] });
};
var IaPage = conIdioma(IaSection);
var HerramientasPage = conIdioma(HerramientasSection);
var GuiaPage = conIdioma(GuiaSection);
var NovedadesPage = conIdioma(NovedadesSection);
//#endregion
//#region src/views/ProductoView.astro
createAstro("https://rindeplus.com");
var $$ProductoView = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductoView;
	const { pagina } = Astro.props;
	const lang = idiomaDe(Astro.currentLocale);
	const textos = DICTIONARIES[lang].paginas;
	const t = textos[pagina];
	const PATHS = {
		ia: IA_PATH,
		herramientas: HERRAMIENTAS_PATH,
		guia: GUIA_PATH,
		novedades: NOVEDADES_PATH
	};
	const Vista = {
		ia: IaPage,
		herramientas: HerramientasPage,
		guia: GuiaPage,
		novedades: NovedadesPage
	}[pagina];
	const atajos = pagina === "herramientas" ? textos.herramientas.grupos.map((g) => ({
		id: g.id,
		label: g.titulo
	})) : pagina === "novedades" ? [] : Object.entries(textos[pagina].secciones).map(([id, label]) => ({
		id,
		label
	}));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": t.meta.title,
		"description": t.meta.description,
		"paths": PATHS[pagina]
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Vista", Vista, { "lang": lang })}${renderComponent($$result, "CtaFinal", CtaFinal, { "lang": lang })}${atajos.length > 0 && renderTemplate`${renderComponent($$result, "SubNav", SubNav_default, {
		"client:idle": true,
		"lang": lang,
		"items": atajos,
		"client:component-hydration": "idle",
		"client:component-path": "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/components/SubNav.jsx",
		"client:component-export": "default"
	})}`}` })}${pagina === "ia" && renderTemplate`${renderScript($$result, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/views/ProductoView.astro?astro&type=script&index=0&lang.ts")}`}`;
}, "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/views/ProductoView.astro", void 0);
//#endregion
export { $$ProductoView as t };
