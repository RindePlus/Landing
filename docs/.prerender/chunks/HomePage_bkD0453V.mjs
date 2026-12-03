import { _ as whatsappUrl, a as conIdioma, g as urlDe, o as useI18n } from "./BaseLayout_7GO32ABn.mjs";
import { useEffect, useId, useRef, useState } from "react";
import { PiArrowDownBold, PiCaretRight, PiCheckCircleFill, PiCloudFill, PiCloudRainFill, PiCloudSunFill, PiInfoFill, PiSunFill, PiWarningFill, PiWarningOctagonFill } from "react-icons/pi";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { FaAndroid, FaApple, FaWhatsapp } from "react-icons/fa";
//#region src/hooks/useIntersectionObserver.js
var useIntersectionObserver = (options = {}) => {
	const elementRef = useRef(null);
	const [isVisible, setIsVisible] = useState(false);
	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				setIsVisible(true);
				if (options.triggerOnce !== false) observer.disconnect();
			} else if (options.triggerOnce === false) setIsVisible(false);
		}, {
			root: null,
			rootMargin: "0px",
			threshold: .1,
			...options
		});
		const currentElement = elementRef.current;
		if (currentElement) observer.observe(currentElement);
		return () => {
			if (currentElement) observer.unobserve(currentElement);
		};
	}, [options]);
	return [elementRef, isVisible];
};
//#endregion
//#region src/components/Reveal.jsx
var Reveal = ({ children, className = "", id, delay }) => {
	const [ref, isVisible] = useIntersectionObserver({
		threshold: .15,
		triggerOnce: true
	});
	const delayClass = delay ? `rp-reveal--delay-${delay}` : "";
	return /* @__PURE__ */ jsx("div", {
		id,
		ref,
		className: `rp-reveal ${delayClass} ${isVisible ? "rp-is-visible" : ""} ${className}`,
		children
	});
};
//#endregion
//#region src/components/LotesMosaic.jsx
var CELL_W = 200;
var CELL_H = 180;
var TONES = 6;
var rng$1 = (seed) => () => {
	let t = seed += 1831565813;
	t = Math.imul(t ^ t >>> 15, t | 1);
	t ^= t + Math.imul(t ^ t >>> 7, t | 61);
	return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
var pathDe = (puntos) => `M${puntos.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join(" L")} Z`;
var buildLotes = ({ cols, rows, seed, resaltado }) => {
	const rand = rng$1(seed);
	const W = cols * CELL_W;
	const H = rows * CELL_H;
	const pts = Array.from({ length: rows + 1 }, (_, r) => Array.from({ length: cols + 1 }, (_, c) => {
		const edgeX = c === 0 || c === cols;
		const edgeY = r === 0 || r === rows;
		return [c * CELL_W + (edgeX ? 0 : (rand() - .5) * CELL_W * .5), r * CELL_H + (edgeY ? 0 : (rand() - .5) * CELL_H * .45)];
	}));
	const [hr, hc] = resaltado ?? [-9, -9];
	if (resaltado) {
		const enderezar = (p, a, b) => {
			p[0] = (a[0] + b[0]) / 2 + (rand() - .5) * CELL_W * .08;
			p[1] = (a[1] + b[1]) / 2 + (rand() - .5) * CELL_H * .08;
		};
		enderezar(pts[hr][hc + 1], pts[hr][hc], pts[hr][hc + 2]);
		enderezar(pts[hr + 1][hc + 2], pts[hr][hc + 2], pts[hr + 2][hc + 2]);
		enderezar(pts[hr + 2][hc + 1], pts[hr + 2][hc], pts[hr + 2][hc + 2]);
		enderezar(pts[hr + 1][hc], pts[hr][hc], pts[hr + 2][hc]);
	}
	const enResaltado = (r, c) => r >= hr && r < hr + 2 && c >= hc && c < hc + 2;
	const lotes = [];
	for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
		const tone = Math.floor(rand() * TONES);
		const angle = Math.round((rand() - .5) * 70);
		if (enResaltado(r, c)) continue;
		lotes.push({
			id: `${r}-${c}`,
			d: pathDe([
				pts[r][c],
				pts[r][c + 1],
				pts[r + 1][c + 1],
				pts[r + 1][c]
			]),
			tone,
			angle
		});
	}
	let lote = null;
	if (resaltado) {
		const contorno = [
			pts[hr][hc],
			pts[hr][hc + 1],
			pts[hr][hc + 2],
			pts[hr + 1][hc + 2],
			pts[hr + 2][hc + 2],
			pts[hr + 2][hc + 1],
			pts[hr + 2][hc],
			pts[hr + 1][hc]
		];
		const xs = contorno.map((p) => p[0]);
		const ys = contorno.map((p) => p[1]);
		const x = Math.min(...xs);
		const y = Math.min(...ys);
		lote = {
			id: "resaltado",
			d: pathDe(contorno),
			tone: 1,
			angle: -6,
			bbox: {
				x,
				y,
				w: Math.max(...xs) - x,
				h: Math.max(...ys) - y
			}
		};
		lotes.push(lote);
	}
	return {
		W,
		H,
		lotes,
		lote
	};
};
var CAMPO_HERO = buildLotes({
	cols: 18,
	rows: 12,
	seed: 20261021,
	resaltado: [5, 10]
});
var LOTE_HERO = CAMPO_HERO.lote;
var Mosaico = ({ campo, idBase, className = "", preserveAspectRatio = "xMidYMid slice" }) => /* @__PURE__ */ jsxs("svg", {
	className: `rp-mosaic ${className}`,
	viewBox: `0 0 ${campo.W} ${campo.H}`,
	preserveAspectRatio,
	"aria-hidden": "true",
	focusable: "false",
	children: [/* @__PURE__ */ jsx("defs", { children: campo.lotes.map((l) => /* @__PURE__ */ jsx("pattern", {
		id: `${idBase}-${l.id}`,
		width: "10",
		height: "10",
		patternUnits: "userSpaceOnUse",
		patternTransform: `rotate(${l.angle})`,
		children: /* @__PURE__ */ jsx("line", {
			className: "rp-mosaic__row",
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "10"
		})
	}, l.id)) }), campo.lotes.map((l) => /* @__PURE__ */ jsxs("g", { children: [
		/* @__PURE__ */ jsx("path", {
			className: `rp-mosaic__lote rp-mosaic__lote--${l.tone}`,
			d: l.d
		}),
		/* @__PURE__ */ jsx("path", {
			d: l.d,
			fill: `url(#${idBase}-${l.id})`
		}),
		/* @__PURE__ */ jsx("path", {
			className: "rp-mosaic__road",
			d: l.d
		})
	] }, l.id))]
});
buildLotes({
	cols: 12,
	rows: 6,
	seed: 20261113
});
var CampoHero = () => /* @__PURE__ */ jsx(Mosaico, {
	campo: CAMPO_HERO,
	idBase: "rpCampoRows",
	className: "rp-mosaic--hero"
});
var CAMPO_INSTALAR = buildLotes({
	cols: 16,
	rows: 5,
	seed: 20261109
});
var CampoInstalar = () => /* @__PURE__ */ jsx(Mosaico, {
	campo: CAMPO_INSTALAR,
	idBase: "rpCampoInstalar"
});
//#endregion
//#region src/data/loteMapa.js
var MAPA = [
	["high2", "M-20 300 C 30 282, 70 300, 110 296 C 150 292, 178 316, 200 340 C 222 364, 250 370, 262 400 C 272 424, 280 440, 286 450 H-20 Z"],
	["high2", "M400 450 C 420 400, 470 370, 540 360 V450 Z"],
	["high2", "M236 168 C 244 140, 290 132, 326 126 C 360 120, 372 104, 412 110 C 452 116, 500 132, 506 168 C 512 198, 478 214, 446 206 C 420 200, 402 218, 370 216 C 338 214, 316 202, 286 204 C 258 206, 230 192, 236 168 Z"],
	["high2", "M440 -20 H540 V90 C 510 80, 480 60, 460 34 C 450 16, 444 0, 440 -20 Z"],
	["mid", "M-20 -20 H286 C 276 18, 248 40, 222 58 C 200 74, 206 98, 188 116 C 170 134, 140 132, 122 152 C 104 172, 112 200, 92 222 C 72 242, 30 236, -20 244 Z"],
	["mid", "M300 30 C 318 14, 356 16, 374 30 C 390 42, 380 62, 358 66 C 336 70, 312 64, 302 52 C 296 44, 294 36, 300 30 Z"],
	["mid", "M258 262 C 270 238, 318 236, 352 240 C 388 244, 410 228, 440 236 C 470 244, 478 272, 456 292 C 436 310, 404 304, 380 320 C 356 336, 318 338, 292 322 C 268 308, 248 286, 258 262 Z"],
	["mid", "M300 404 C 314 388, 344 386, 366 396 C 384 404, 390 424, 380 450 H306 C 296 436, 292 418, 300 404 Z"],
	["low", "M-20 -20 H196 C 186 14, 160 34, 138 52 C 118 68, 122 92, 100 108 C 78 124, 50 118, 30 136 C 14 150, 0 158, -20 160 Z"],
	["low", "M318 266 C 334 252, 366 258, 384 254 C 410 248, 432 260, 426 278 C 420 294, 394 290, 374 302 C 354 314, 326 310, 316 294 C 308 282, 308 274, 318 266 Z"],
	["low2", "M-20 -20 H118 C 110 8, 92 22, 70 36 C 52 48, 48 66, 28 76 C 12 84, -2 86, -20 88 Z"],
	["low2", "M352 270 C 362 262, 382 264, 392 270 C 400 276, 396 286, 384 288 C 372 290, 358 288, 352 282 C 348 278, 348 274, 352 270 Z"]
];
var de = (nivel) => MAPA.filter(([n]) => n === nivel).map(([, d]) => d);
var AMB_ALTO = de("high2").join(" ");
var AMB_BAJO = de("mid").join(" ");
var AMB_MEDIO = `M-20 -20 H560 V460 H-20 Z ${AMB_ALTO} ${AMB_BAJO}`;
var bajos = de("mid");
var BORDES = [
	AMB_ALTO,
	`${bajos[0]} ${bajos[1]}`,
	`${bajos[2]} ${bajos[3]}`
];
var aPoligono = (d) => {
	const t = d.match(/[MHVCZ]|-?\d*\.?\d+/g);
	const pts = [];
	let x = 0;
	let y = 0;
	let cmd = "";
	let i = 0;
	const num = () => Number(t[i++]);
	while (i < t.length) {
		if (/[MHVCZ]/.test(t[i])) cmd = t[i++];
		if (cmd === "Z") continue;
		if (cmd === "M") {
			x = num();
			y = num();
			pts.push([x, y]);
		} else if (cmd === "H") {
			x = num();
			pts.push([x, y]);
		} else if (cmd === "V") {
			y = num();
			pts.push([x, y]);
		} else if (cmd === "C") {
			const [x1, y1, x2, y2, x3, y3] = [
				num(),
				num(),
				num(),
				num(),
				num(),
				num()
			];
			for (let k = 1; k <= 12; k += 1) {
				const s = k / 12;
				const u = 1 - s;
				pts.push([u * u * u * x + 3 * u * u * s * x1 + 3 * u * s * s * x2 + s * s * s * x3, u * u * u * y + 3 * u * u * s * y1 + 3 * u * s * s * y2 + s * s * s * y3]);
			}
			x = x3;
			y = y3;
		}
	}
	return pts;
};
var adentro = (pts, px, py) => {
	let dentro = false;
	for (let a = 0, b = pts.length - 1; a < pts.length; b = a, a += 1) {
		const [xa, ya] = pts[a];
		const [xb, yb] = pts[b];
		if (ya > py !== yb > py && px < (xb - xa) * (py - ya) / (yb - ya) + xa) dentro = !dentro;
	}
	return dentro;
};
var POLIGONOS = MAPA.map(([nivel, d]) => [nivel, aPoligono(d)]);
var ORDEN = [
	"low2",
	"low",
	"mid",
	"high2"
];
/** Nivel del mapa en (x, y): low2 | low | mid | high | high2. */
var nivelEn = (x, y) => {
	for (const nivel of ORDEN) if (POLIGONOS.some(([n, pts]) => n === nivel && adentro(pts, x, y))) return nivel;
	return "high";
};
var NIVELES = [
	"low2",
	"low",
	"mid",
	"high",
	"high2"
];
//#endregion
//#region src/components/LoteMap.jsx
var { d: LOTE, bbox } = LOTE_HERO;
var PAD = 4;
var VIEWBOX = `${bbox.x - PAD} ${bbox.y - PAD} ${bbox.w + 8} ${bbox.h + 8}`;
var LIENZO = `translate(${bbox.x} ${bbox.y}) scale(${bbox.w / 520} ${bbox.h / 430})`;
var MUESTRAS = [
	110,
	260,
	410
].flatMap((x, c) => [
	92,
	212,
	332
].map((y, r) => ({
	x,
	y,
	i: c * 3 + r
})));
var rng = (seed) => () => {
	let t = seed += 1831565813;
	t = Math.imul(t ^ t >>> 15, t | 1);
	t ^= t + Math.imul(t ^ t >>> 7, t | 61);
	return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
var azar = rng(431);
var GOTAS = Array.from({ length: 28 }, (_, i) => ({
	x: Math.round(azar() * 560 - 20),
	y: Math.round(azar() * 430),
	d: Math.round(azar() * 5) / 10,
	i
}));
var CELDA = 40;
var DOSIS = {
	low2: 1,
	low: 1,
	mid: 1,
	high: 2,
	high2: 3
};
var CELDAS$1 = Array.from({ length: 11 }, (_, f) => Array.from({ length: 13 }, (_, c) => ({
	x: c * CELDA,
	y: f * CELDA,
	c,
	dosis: DOSIS[nivelEn(c * CELDA + CELDA / 2, f * CELDA + CELDA / 2)]
}))).flat();
var PASADA_ALTO = 43;
var PASADAS = Array.from({ length: 10 }, (_, i) => ({
	y: i * PASADA_ALTO,
	i
}));
var BLOQUE = 26;
var azarRinde = rng(97);
var BLOQUES = PASADAS.flatMap(({ y }) => Array.from({ length: 20 }, (_, c) => {
	const base = NIVELES.indexOf(nivelEn(c * BLOQUE + BLOQUE / 2, y + PASADA_ALTO / 2));
	const r = azarRinde();
	const salto = r < .1 ? 1 : r > .92 ? -1 : 0;
	const nivel = NIVELES[Math.min(NIVELES.length - 1, Math.max(0, base + salto))];
	return {
		x: c * BLOQUE,
		y,
		nivel
	};
}));
var RAFAGAS = [
	"M-60 120 C 60 96, 140 146, 260 118 S 430 92, 580 116",
	"M-60 210 C 40 190, 160 236, 280 206 S 450 186, 580 204",
	"M-60 300 C 80 282, 170 322, 300 296 S 460 276, 580 292"
];
var AVISOS = [
	"planificar",
	"preparar",
	"fertilizar",
	"sequia",
	"calor",
	"lluvia",
	"cerrar"
];
var LoteMap = ({ aria, avisos }) => /* @__PURE__ */ jsxs("figure", {
	className: "rp-lote",
	children: [/* @__PURE__ */ jsxs("svg", {
		className: "rp-lote__map",
		viewBox: VIEWBOX,
		role: "img",
		"aria-label": aria,
		children: [
			/* @__PURE__ */ jsxs("defs", { children: [
				/* @__PURE__ */ jsx("clipPath", {
					id: "rpLoteClip",
					children: /* @__PURE__ */ jsx("path", { d: LOTE })
				}),
				/* @__PURE__ */ jsx("pattern", {
					id: "rpLoteRows",
					width: "9",
					height: "9",
					patternUnits: "userSpaceOnUse",
					patternTransform: "rotate(-6)",
					children: /* @__PURE__ */ jsx("line", {
						className: "rp-lote__row",
						x1: "0",
						y1: "0",
						x2: "0",
						y2: "9"
					})
				}),
				/* @__PURE__ */ jsxs("linearGradient", {
					id: "rpLoteBarrido",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "0",
					children: [
						/* @__PURE__ */ jsx("stop", {
							offset: "0",
							className: "rp-lote__barrido-borde"
						}),
						/* @__PURE__ */ jsx("stop", {
							offset: "0.7",
							className: "rp-lote__barrido-centro"
						}),
						/* @__PURE__ */ jsx("stop", {
							offset: "1",
							className: "rp-lote__barrido-borde"
						})
					]
				}),
				/* @__PURE__ */ jsx("filter", {
					id: "rpMapaFundido",
					x: "-5%",
					y: "-5%",
					width: "110%",
					height: "110%",
					children: /* @__PURE__ */ jsx("feGaussianBlur", { stdDeviation: "2.5" })
				}),
				/* @__PURE__ */ jsxs("linearGradient", {
					id: "rpNdviBorde",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "0",
					children: [/* @__PURE__ */ jsx("stop", {
						offset: "0.44",
						stopColor: "#ffffff"
					}), /* @__PURE__ */ jsx("stop", {
						offset: "0.56",
						stopColor: "#000000"
					})]
				}),
				/* @__PURE__ */ jsx("mask", {
					id: "rpNdviMascara",
					maskUnits: "userSpaceOnUse",
					x: "-40",
					y: "-40",
					width: "600",
					height: "510",
					children: /* @__PURE__ */ jsx("rect", {
						className: "rp-lote__revelado",
						x: "-665",
						y: "-40",
						width: "1240",
						height: "510",
						fill: "url(#rpNdviBorde)"
					})
				}),
				/* @__PURE__ */ jsx("pattern", {
					id: "rpRindeMapa",
					x: "0",
					y: "0",
					width: "520",
					height: "430",
					patternUnits: "userSpaceOnUse",
					children: BLOQUES.map((b) => /* @__PURE__ */ jsx("rect", {
						className: `rp-lote__rinde--${b.nivel}`,
						x: b.x,
						y: b.y,
						width: 25,
						height: 42
					}, `${b.x}-${b.y}`))
				})
			] }),
			/* @__PURE__ */ jsxs("g", {
				clipPath: "url(#rpLoteClip)",
				children: [
					/* @__PURE__ */ jsxs("g", {
						transform: LIENZO,
						children: [/* @__PURE__ */ jsx("rect", {
							className: "rp-lote__suelo",
							x: "-40",
							y: "-40",
							width: "600",
							height: "510"
						}), /* @__PURE__ */ jsx("g", {
							mask: "url(#rpNdviMascara)",
							children: /* @__PURE__ */ jsxs("g", {
								className: "rp-lote__mapa",
								filter: "url(#rpMapaFundido)",
								children: [/* @__PURE__ */ jsx("rect", {
									className: "rp-lote__mapa--high",
									x: "-40",
									y: "-40",
									width: "600",
									height: "510"
								}), MAPA.map(([nivel, d], i) => /* @__PURE__ */ jsx("path", {
									className: `rp-lote__mapa--${nivel}`,
									d
								}, i))]
							})
						})]
					}),
					/* @__PURE__ */ jsx("rect", {
						x: bbox.x,
						y: bbox.y,
						width: bbox.w,
						height: bbox.h,
						fill: "url(#rpLoteRows)"
					}),
					/* @__PURE__ */ jsxs("g", {
						transform: LIENZO,
						children: [
							/* @__PURE__ */ jsx("path", {
								className: "rp-lote__contour",
								d: "M20 210 C 120 180, 220 230, 330 200 C 410 178, 470 206, 520 190"
							}),
							/* @__PURE__ */ jsx("path", {
								className: "rp-lote__contour",
								d: "M20 290 C 110 262, 200 318, 300 300 C 380 286, 450 312, 520 300"
							}),
							/* @__PURE__ */ jsx("path", {
								className: "rp-lote__contour",
								d: "M60 120 C 160 104, 250 150, 360 124 C 420 110, 470 124, 520 116"
							}),
							/* @__PURE__ */ jsx("rect", {
								className: "rp-lote__escaneo",
								x: "-90",
								y: "-20",
								width: "90",
								height: "470",
								fill: "url(#rpLoteBarrido)"
							}),
							/* @__PURE__ */ jsxs("g", {
								className: "rp-esc rp-esc--planificar",
								children: [
									/* @__PURE__ */ jsx("path", {
										className: "rp-esc__ambiente rp-esc__ambiente--1",
										d: AMB_ALTO
									}),
									/* @__PURE__ */ jsx("path", {
										className: "rp-esc__ambiente rp-esc__ambiente--2",
										d: AMB_MEDIO,
										fillRule: "evenodd"
									}),
									/* @__PURE__ */ jsx("path", {
										className: "rp-esc__ambiente rp-esc__ambiente--3",
										d: AMB_BAJO
									}),
									BORDES.map((d, i) => /* @__PURE__ */ jsx("path", {
										className: `rp-esc__borde rp-esc__borde--${i + 1}`,
										d,
										pathLength: "1"
									}, i))
								]
							}),
							/* @__PURE__ */ jsx("g", {
								className: "rp-esc rp-esc--preparar",
								children: MUESTRAS.map((m) => /* @__PURE__ */ jsxs("g", {
									className: "rp-esc__muestra",
									style: { "--i": m.i },
									transform: `translate(${m.x} ${m.y})`,
									children: [/* @__PURE__ */ jsx("circle", {
										className: "rp-esc__muestra-anillo",
										r: "16"
									}), /* @__PURE__ */ jsx("circle", {
										className: "rp-esc__muestra-punto",
										r: "5"
									})]
								}, m.i))
							}),
							/* @__PURE__ */ jsxs("g", {
								className: "rp-esc rp-esc--fertilizar",
								children: [/* @__PURE__ */ jsx("rect", {
									className: "rp-esc__celdas-fondo",
									x: "-20",
									y: "-20",
									width: "560",
									height: "470"
								}), CELDAS$1.map((c) => /* @__PURE__ */ jsx("rect", {
									className: `rp-esc__celda rp-esc__celda--${c.dosis}`,
									style: { "--c": c.c },
									x: c.x + 1.5,
									y: c.y + 1.5,
									width: 37,
									height: 37,
									rx: "2"
								}, `${c.x}-${c.y}`))]
							}),
							/* @__PURE__ */ jsxs("g", {
								className: "rp-esc rp-esc--sequia",
								children: [/* @__PURE__ */ jsx("path", {
									className: "rp-esc__seco rp-esc__seco--bajo",
									d: AMB_BAJO
								}), /* @__PURE__ */ jsx("rect", {
									className: "rp-esc__seco rp-esc__seco--todo",
									x: "-20",
									y: "-20",
									width: "560",
									height: "470"
								})]
							}),
							/* @__PURE__ */ jsxs("g", {
								className: "rp-esc rp-esc--calor",
								children: [
									/* @__PURE__ */ jsx("rect", {
										className: "rp-esc__calido",
										x: "-20",
										y: "-20",
										width: "560",
										height: "470"
									}),
									/* @__PURE__ */ jsxs("g", {
										className: "rp-esc__sol",
										transform: "translate(440 78)",
										children: [/* @__PURE__ */ jsx("g", {
											className: "rp-esc__rayos",
											children: Array.from({ length: 8 }, (_, i) => /* @__PURE__ */ jsx("line", {
												className: "rp-esc__rayo",
												x1: "0",
												y1: "-44",
												x2: "0",
												y2: "-62",
												transform: `rotate(${i * 45})`
											}, i))
										}), /* @__PURE__ */ jsx("circle", {
											className: "rp-esc__sol-disco",
											r: "30"
										})]
									}),
									[
										150,
										260,
										370
									].map((x, i) => /* @__PURE__ */ jsx("path", {
										className: "rp-esc__vaho",
										style: { "--i": i },
										d: `M${x} 340 c 10 -14, -10 -28, 0 -42 s -10 -28, 0 -42`
									}, x))
								]
							}),
							/* @__PURE__ */ jsxs("g", {
								className: "rp-esc rp-esc--lluvia",
								children: [
									/* @__PURE__ */ jsx("rect", {
										className: "rp-esc__nublado",
										x: "-20",
										y: "-20",
										width: "560",
										height: "470"
									}),
									/* @__PURE__ */ jsx("path", {
										className: "rp-esc__verdor",
										d: AMB_MEDIO,
										fillRule: "evenodd"
									}),
									/* @__PURE__ */ jsx("g", {
										className: "rp-esc__gotas",
										children: GOTAS.map((g) => /* @__PURE__ */ jsx("line", {
											className: "rp-esc__gota",
											style: { "--d": `${g.d}s` },
											x1: g.x,
											y1: g.y,
											x2: g.x - 8,
											y2: g.y + 22
										}, g.i))
									})
								]
							}),
							/* @__PURE__ */ jsx("g", {
								className: "rp-esc rp-esc--cerrar",
								children: PASADAS.map((p) => /* @__PURE__ */ jsx("rect", {
									className: `rp-esc__pasada ${p.i % 2 ? "rp-esc__pasada--vuelta" : ""}`,
									style: { "--i": p.i },
									x: "0",
									y: p.y,
									width: "520",
									height: PASADA_ALTO,
									fill: "url(#rpRindeMapa)"
								}, p.i))
							}),
							/* @__PURE__ */ jsx("rect", {
								className: "rp-esc__barrido",
								x: "-90",
								y: "-20",
								width: "90",
								height: "470",
								fill: "url(#rpLoteBarrido)"
							}),
							/* @__PURE__ */ jsx("g", {
								className: "rp-lote__viento",
								children: RAFAGAS.map((d, i) => /* @__PURE__ */ jsx("path", {
									className: "rp-lote__rafaga",
									style: { "--i": i },
									d,
									pathLength: "1"
								}, i))
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsx("path", {
				className: "rp-lote__outline",
				d: LOTE,
				pathLength: "1"
			})
		]
	}), avisos && /* @__PURE__ */ jsx("div", {
		className: "rp-lote__avisos",
		"aria-hidden": "true",
		children: AVISOS.map((id) => /* @__PURE__ */ jsxs("div", {
			className: `rp-lote__aviso rp-lote__aviso--${id}`,
			children: [/* @__PURE__ */ jsx("span", {
				className: "rp-lote__aviso-titulo",
				children: avisos[id].titulo
			}), /* @__PURE__ */ jsx("span", {
				className: "rp-lote__aviso-texto",
				children: avisos[id].texto
			})]
		}, id))
	})]
});
//#endregion
//#region src/components/PlataformaUI.jsx
var a = (s) => ({ "--a": `${s}s` });
var ICONO_NIVEL = {
	critico: PiWarningOctagonFill,
	alerta: PiWarningFill,
	info: PiInfoFill,
	ok: PiCheckCircleFill
};
var Ventana = ({ titulo, children, className = "", activa, legible }) => {
	const t = useI18n().dict.ui;
	return /* @__PURE__ */ jsxs("div", {
		className: `rp-ui rp-ui-ventana ${activa ? "is-on" : ""} ${className}`,
		"aria-hidden": legible ? void 0 : "true",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "rp-ui-ventana__barra",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "rp-ui-ventana__puntos",
				children: [
					/* @__PURE__ */ jsx("i", {}),
					/* @__PURE__ */ jsx("i", {}),
					/* @__PURE__ */ jsx("i", {})
				]
			}), /* @__PURE__ */ jsx("span", {
				className: "rp-ui-ventana__url",
				children: t.ventana
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "rp-ui-ventana__cuerpo",
			children: [titulo && /* @__PURE__ */ jsxs("p", {
				className: "rp-ui-tarjeta__titulo",
				children: [titulo, /* @__PURE__ */ jsx(PiCaretRight, {})]
			}), children]
		})]
	});
};
var CX = 80;
var CY = 78;
var R = 54;
var angulo = (v) => 150 + 2.4 * v;
var punto = (v, r = R) => {
	const t = angulo(v) * Math.PI / 180;
	return [CX + r * Math.cos(t), CY + r * Math.sin(t)];
};
var arco = (v0, v1) => {
	const [x0, y0] = punto(v0);
	const [x1, y1] = punto(v1);
	const grande = (v1 - v0) * 2.4 > 180 ? 1 : 0;
	return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${R} ${R} 0 ${grande} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};
var Medidor = ({ valor = 48, etiqueta, estado }) => {
	const [nx, ny] = punto(0, 38);
	return /* @__PURE__ */ jsxs("div", {
		className: "rp-ui-medidor",
		children: [
			/* @__PURE__ */ jsxs("svg", {
				viewBox: "0 0 160 132",
				className: "rp-ui-medidor__svg",
				children: [
					/* @__PURE__ */ jsx("path", {
						d: arco(0, 25),
						className: "rp-ui-medidor__zona rp-ui-medidor__zona--critico"
					}),
					/* @__PURE__ */ jsx("path", {
						d: arco(25, 50),
						className: "rp-ui-medidor__zona rp-ui-medidor__zona--alerta"
					}),
					/* @__PURE__ */ jsx("path", {
						d: arco(50, 100),
						className: "rp-ui-medidor__zona rp-ui-medidor__zona--ok"
					}),
					/* @__PURE__ */ jsx("g", {
						className: "rp-ui-medidor__aguja",
						style: {
							"--giro": `${2.4 * valor}deg`,
							transformOrigin: `${CX}px ${CY}px`
						},
						children: /* @__PURE__ */ jsx("line", {
							x1: CX,
							y1: CY,
							x2: nx,
							y2: ny
						})
					}),
					/* @__PURE__ */ jsx("circle", {
						cx: CX,
						cy: CY,
						r: "4",
						className: "rp-ui-medidor__centro"
					}),
					/* @__PURE__ */ jsxs("text", {
						x: CX,
						y: 108,
						textAnchor: "middle",
						className: "rp-ui-medidor__valor",
						children: [valor, /* @__PURE__ */ jsx("tspan", {
							className: "rp-ui-medidor__unidad",
							children: " %"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "rp-ui-medidor__etiqueta",
				children: etiqueta
			}),
			estado && /* @__PURE__ */ jsx("span", {
				className: "rp-ui-pill rp-ui-pill--alerta",
				children: estado
			})
		]
	});
};
var AguaUtil = ({ activa, sinVentana }) => {
	const t = useI18n().dict.ui.agua;
	const cuerpo = /* @__PURE__ */ jsxs("div", {
		className: "rp-ui-agua",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "rp-ui-a",
				style: a(.05),
				children: /* @__PURE__ */ jsx(Medidor, {
					valor: 48,
					etiqueta: t.etiqueta,
					estado: t.estado
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "rp-ui-agua__ambientes",
				children: [/* @__PURE__ */ jsx("p", {
					className: "rp-ui-rotulo rp-ui-a",
					style: a(.2),
					children: t.ambientes
				}), t.zonas.map((z, i) => /* @__PURE__ */ jsxs("div", {
					className: `rp-ui-zona rp-ui-zona--${z.nivel} rp-ui-a`,
					style: a(.3 + i * .12),
					children: [
						/* @__PURE__ */ jsx("span", { children: z.nombre }),
						/* @__PURE__ */ jsxs("strong", { children: [z.valor, " %"] }),
						/* @__PURE__ */ jsx("i", { style: { "--v": `${z.valor}%` } })
					]
				}, z.nombre))]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "rp-ui-pie rp-ui-a",
				style: a(.75),
				children: t.pie
			})
		]
	});
	if (sinVentana) return /* @__PURE__ */ jsx("div", {
		className: `rp-ui ${activa ? "is-on" : ""}`,
		"aria-hidden": "true",
		children: cuerpo
	});
	return /* @__PURE__ */ jsx(Ventana, {
		titulo: t.titulo,
		activa,
		children: cuerpo
	});
};
var Alertas = ({ activa, cuantas = 3, sinVentana }) => {
	const t = useI18n().dict.ui.alertas;
	const cuerpo = /* @__PURE__ */ jsx("div", {
		className: "rp-ui-alertas",
		children: t.items.slice(0, cuantas).map((al, i) => {
			const Icono = ICONO_NIVEL[al.nivel];
			return /* @__PURE__ */ jsxs("div", {
				className: `rp-ui-alerta rp-ui-alerta--${al.nivel} rp-ui-a`,
				style: a(.1 + i * .18),
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "rp-ui-alerta__icono",
						children: /* @__PURE__ */ jsx(Icono, {})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "rp-ui-alerta__texto",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "rp-ui-alerta__titulo",
								children: al.titulo
							}),
							/* @__PURE__ */ jsx("p", {
								className: "rp-ui-alerta__lote",
								children: al.lote
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "rp-ui-alerta__accion",
								children: [
									/* @__PURE__ */ jsx("b", { children: t.accion }),
									" ",
									al.texto
								]
							})
						]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "rp-ui-alerta__seccion",
						children: [al.seccion, /* @__PURE__ */ jsx(PiCaretRight, {})]
					})
				]
			}, al.titulo);
		})
	});
	if (sinVentana) return /* @__PURE__ */ jsx("div", {
		className: `rp-ui ${activa ? "is-on" : ""}`,
		"aria-hidden": "true",
		children: cuerpo
	});
	return /* @__PURE__ */ jsx(Ventana, {
		titulo: t.titulo,
		activa,
		children: cuerpo
	});
};
var conNegritas = (s) => s.split(/(\*[^*]+\*|_[^_]+_)/).map((p, i) => {
	if (p.startsWith("*")) return /* @__PURE__ */ jsx("b", { children: p.slice(1, -1) }, i);
	if (p.startsWith("_")) return /* @__PURE__ */ jsx("i", { children: p.slice(1, -1) }, i);
	return p;
});
var AvisoWhatsApp = ({ activa, completo }) => {
	const t = useI18n().dict.ui.whatsapp;
	return /* @__PURE__ */ jsxs("div", {
		className: `rp-ui rp-ui-wa ${activa ? "is-on" : ""}`,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "rp-ui-wa__barra",
			children: [/* @__PURE__ */ jsx("span", {
				className: "rp-ui-wa__avatar",
				children: "R"
			}), /* @__PURE__ */ jsx("span", {
				className: "rp-ui-wa__contacto",
				children: t.contacto
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "rp-ui-wa__chat",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "rp-ui-wa__burbuja rp-ui-a",
					style: a(.1),
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "rp-ui-a",
							style: a(.25),
							children: t.saludo
						}),
						/* @__PURE__ */ jsx("p", {
							className: "rp-ui-a",
							style: a(.45),
							children: conNegritas(t.campo)
						}),
						/* @__PURE__ */ jsx("ul", { children: t.lineas.map((l, i) => /* @__PURE__ */ jsx("li", {
							className: "rp-ui-a",
							style: a(.6 + i * .15),
							children: l
						}, l)) }),
						/* @__PURE__ */ jsx("p", {
							className: "rp-ui-a",
							style: a(1.1),
							children: t.cierre
						}),
						/* @__PURE__ */ jsx("span", {
							className: "rp-ui-wa__hora",
							children: t.hora
						})
					]
				}),
				/* @__PURE__ */ jsx("span", {
					className: "rp-ui-wa__boton rp-ui-a",
					style: a(1.35),
					children: t.boton
				}),
				completo && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("div", {
					className: "rp-ui-wa__burbuja rp-ui-wa__burbuja--propia rp-ui-a",
					style: a(1.9),
					children: [/* @__PURE__ */ jsx("p", { children: t.respuesta }), /* @__PURE__ */ jsx("span", {
						className: "rp-ui-wa__hora",
						children: t.detalle.hora
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "rp-ui-wa__burbuja rp-ui-a",
					style: a(2.5),
					children: [
						/* @__PURE__ */ jsx("p", { children: conNegritas(t.detalle.titulo) }),
						/* @__PURE__ */ jsx("p", { children: conNegritas(t.detalle.lote) }),
						/* @__PURE__ */ jsx("ul", { children: t.detalle.lineas.map((l, i) => /* @__PURE__ */ jsx("li", {
							className: "rp-ui-a",
							style: a(2.7 + i * .15),
							children: l
						}, l)) }),
						/* @__PURE__ */ jsx("span", {
							className: "rp-ui-wa__hora",
							children: t.detalle.hora
						})
					]
				})] })
			]
		})]
	});
};
var RAMPA = [
	"#8a542d",
	"#dbb970",
	"#f0eca5",
	"#b3df78",
	"#51c672",
	"#359792",
	"#1b5978"
];
var COLS = 28;
var ndvi = (cc, ff) => {
	const c = cc / 2;
	const f = ff / 2;
	const v = .55 + .25 * Math.sin(c * .55 + .6) * Math.cos(f * .7 - .4) + .18 * Math.cos((c - 9) * .45) - .35 * Math.exp(-((c - 4) ** 2 + (f - 6) ** 2) / 6);
	return Math.max(0, Math.min(RAMPA.length - 1, Math.round(v * (RAMPA.length - 1))));
};
var CELDAS = Array.from({ length: 504 }, (_, k) => {
	const c = k % COLS;
	const f = Math.floor(k / COLS);
	return {
		c,
		f,
		color: RAMPA[ndvi(c, f)]
	};
});
var MapaNdvi = ({ activa, sinVentana }) => {
	const t = useI18n().dict.ui.mapa;
	const clip = `rp-ui-lote-${useId().replace(/:/g, "")}`;
	const cuerpo = /* @__PURE__ */ jsxs("div", {
		className: "rp-ui-mapa",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "rp-ui-mapa__controles rp-ui-a",
				style: a(.05),
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "rp-ui-pill",
						children: t.capa
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "rp-ui-mapa__fecha",
						children: [
							"‹ ",
							t.fecha,
							" ›"
						]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "rp-ui-segmento",
						children: [/* @__PURE__ */ jsx("b", { children: t.escala[0] }), /* @__PURE__ */ jsx("span", { children: t.escala[1] })]
					})
				]
			}),
			/* @__PURE__ */ jsxs("svg", {
				viewBox: "0 0 280 170",
				className: "rp-ui-mapa__svg",
				children: [
					/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsx("clipPath", {
						id: clip,
						children: /* @__PURE__ */ jsx("path", { d: "M18 22 L250 8 L268 150 L34 162 Z" })
					}) }),
					/* @__PURE__ */ jsx("rect", {
						x: "0",
						y: "0",
						width: "280",
						height: "170",
						className: "rp-ui-mapa__fondo"
					}),
					/* @__PURE__ */ jsx("g", {
						clipPath: `url(#${clip})`,
						children: CELDAS.map(({ c, f, color }) => /* @__PURE__ */ jsx("rect", {
							x: c * 10,
							y: f * 9.5,
							width: "10.5",
							height: "10",
							fill: color,
							className: "rp-ui-mapa__celda",
							style: { "--a": `${.15 + c * .02 + f * .008}s` }
						}, `${c}-${f}`))
					}),
					/* @__PURE__ */ jsx("path", {
						d: "M18 22 L250 8 L268 150 L34 162 Z",
						className: "rp-ui-mapa__borde"
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "rp-ui-mapa__leyenda rp-ui-a",
				style: a(.8),
				children: [
					/* @__PURE__ */ jsx("span", { children: t.bajo }),
					/* @__PURE__ */ jsx("i", { style: { background: `linear-gradient(90deg, ${RAMPA.join(", ")})` } }),
					/* @__PURE__ */ jsx("span", { children: t.alto })
				]
			})
		]
	});
	if (sinVentana) return /* @__PURE__ */ jsx("div", {
		className: `rp-ui ${activa ? "is-on" : ""}`,
		"aria-hidden": "true",
		children: cuerpo
	});
	return /* @__PURE__ */ jsx(Ventana, {
		titulo: t.titulo,
		activa,
		children: cuerpo
	});
};
var Fertilizacion = ({ activa, sinVentana }) => {
	const t = useI18n().dict.ui.fert;
	const cuerpo = /* @__PURE__ */ jsxs("div", {
		className: "rp-ui-fert",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "rp-ui-rotulo rp-ui-a",
				style: a(.05),
				children: t.resumen
			}),
			t.filas.map((f, i) => /* @__PURE__ */ jsxs("div", {
				className: "rp-ui-fert__fila rp-ui-a",
				style: a(.15 + i * .12),
				children: [/* @__PURE__ */ jsx("span", { children: f.rotulo }), /* @__PURE__ */ jsx("strong", { children: f.valor })]
			}, f.rotulo)),
			/* @__PURE__ */ jsxs("div", {
				className: "rp-ui-fert__fila rp-ui-fert__fila--total rp-ui-a",
				style: a(.6),
				children: [/* @__PURE__ */ jsx("span", { children: t.ganancia.rotulo }), /* @__PURE__ */ jsx("strong", { children: t.ganancia.valor })]
			})
		]
	});
	if (sinVentana) return /* @__PURE__ */ jsx("div", {
		className: `rp-ui ${activa ? "is-on" : ""}`,
		"aria-hidden": "true",
		children: cuerpo
	});
	return /* @__PURE__ */ jsx(Ventana, {
		titulo: t.titulo,
		activa,
		children: cuerpo
	});
};
var AnalisisSuelo = ({ activa }) => {
	const t = useI18n().dict.ui.suelo;
	return /* @__PURE__ */ jsx(Ventana, {
		titulo: t.titulo,
		activa,
		children: /* @__PURE__ */ jsxs("div", {
			className: "rp-ui-suelo",
			children: [/* @__PURE__ */ jsx("p", {
				className: "rp-ui-rotulo rp-ui-a",
				style: a(.05),
				children: t.muestra
			}), t.filas.map((f, i) => /* @__PURE__ */ jsxs("div", {
				className: "rp-ui-suelo__fila rp-ui-a",
				style: a(.15 + i * .12),
				children: [
					/* @__PURE__ */ jsx("span", { children: f.rotulo }),
					/* @__PURE__ */ jsx("strong", { children: f.valor }),
					/* @__PURE__ */ jsx("span", {
						className: `rp-ui-suelo__estado rp-ui-suelo__estado--${f.nivel}`,
						children: f.estado
					})
				]
			}, f.rotulo))]
		})
	});
};
var CIELO = {
	sol: PiSunFill,
	"nubes-sol": PiCloudSunFill,
	lluvia: PiCloudRainFill,
	nubes: PiCloudFill
};
var Clima = ({ activa }) => {
	const t = useI18n().dict.ui.clima;
	return /* @__PURE__ */ jsx(Ventana, {
		titulo: t.titulo,
		activa,
		children: /* @__PURE__ */ jsx("div", {
			className: "rp-ui-clima",
			children: t.dias.map((d, i) => {
				const Icono = CIELO[d.cielo];
				return /* @__PURE__ */ jsxs("div", {
					className: `rp-ui-clima__dia rp-ui-a${i === 0 ? " is-hoy" : ""}`,
					style: a(.1 + i * .08),
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "rp-ui-clima__nombre",
							children: d.dia
						}),
						/* @__PURE__ */ jsx(Icono, { className: `rp-ui-clima__cielo rp-ui-clima__cielo--${d.cielo}` }),
						/* @__PURE__ */ jsxs("span", {
							className: "rp-ui-clima__temp",
							children: [
								/* @__PURE__ */ jsxs("b", { children: [d.max, "°"] }),
								" ",
								d.min,
								"°"
							]
						}),
						/* @__PURE__ */ jsxs("span", {
							className: `rp-ui-clima__mm${d.mm ? "" : " is-cero"}`,
							children: [d.mm, " mm"]
						})
					]
				}, d.dia);
			})
		})
	});
};
var Tablero = ({ activa }) => {
	const t = useI18n().dict.ui.tablero;
	return /* @__PURE__ */ jsxs("div", {
		className: `rp-ui rp-ui-tablero ${activa ? "is-on" : ""}`,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsxs("p", {
			className: "rp-ui-tablero__titulo rp-ui-a",
			style: a(.05),
			children: [t.titulo, /* @__PURE__ */ jsx("span", { children: t.resumen })]
		}), t.filas.map((f, i) => /* @__PURE__ */ jsxs("div", {
			className: `rp-ui-tablero__fila rp-ui-tablero__fila--${f.nivel} rp-ui-a`,
			style: a(.15 + i * .1),
			children: [
				/* @__PURE__ */ jsx("b", { children: f.lote }),
				/* @__PURE__ */ jsx("span", { children: f.cultivo }),
				/* @__PURE__ */ jsxs("span", {
					className: "rp-ui-tablero__agua",
					children: [
						/* @__PURE__ */ jsx("i", { style: { "--v": `${f.agua}%` } }),
						f.agua,
						" %"
					]
				})
			]
		}, f.lote))]
	});
};
var FichaLote = ({ activa }) => {
	const t = useI18n().dict.ui.lote;
	return /* @__PURE__ */ jsxs("div", {
		className: `rp-ui rp-ui-ficha ${activa ? "is-on" : ""}`,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "rp-ui-ficha__nombre rp-ui-a",
				style: a(.05),
				children: t.nombre
			}),
			/* @__PURE__ */ jsx("p", {
				className: "rp-ui-ficha__detalle rp-ui-a",
				style: a(.15),
				children: t.detalle
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "rp-ui-ficha__ambiente rp-ui-a",
				style: a(.3),
				children: [
					/* @__PURE__ */ jsx("i", {}),
					t.ambiente,
					" · ",
					/* @__PURE__ */ jsx("b", { children: t.rinde })
				]
			})
		]
	});
};
//#endregion
//#region src/assets/campo/pampa-avion.webp
var pampa_avion_default = new Proxy({
	"src": "/assets/pampa-avion.BNwpczKz.webp",
	"width": 1920,
	"height": 1080,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/pampa-avion.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/pampa-avion.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/pampa-avion.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/campo/pampa-avion-1100.webp
var pampa_avion_1100_default = new Proxy({
	"src": "/assets/pampa-avion-1100.CXukT37-.webp",
	"width": 1100,
	"height": 619,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/pampa-avion-1100.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/pampa-avion-1100.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/pampa-avion-1100.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/campo/soja-atardecer.webp
var soja_atardecer_default = new Proxy({
	"src": "/assets/soja-atardecer.CQTKi0dY.webp",
	"width": 2048,
	"height": 1536,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/soja-atardecer.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/soja-atardecer.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/soja-atardecer.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/campo/soja-atardecer-1100.webp
var soja_atardecer_1100_default = new Proxy({
	"src": "/assets/soja-atardecer-1100.lxPGnJoD.webp",
	"width": 1100,
	"height": 825,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/soja-atardecer-1100.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/soja-atardecer-1100.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/soja-atardecer-1100.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/campo/girasol-tormenta.webp
var girasol_tormenta_default = new Proxy({
	"src": "/assets/girasol-tormenta.CZDsdYof.webp",
	"width": 1920,
	"height": 1080,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/girasol-tormenta.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/girasol-tormenta.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/girasol-tormenta.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/campo/girasol-tormenta-1100.webp
var girasol_tormenta_1100_default = new Proxy({
	"src": "/assets/girasol-tormenta-1100.AD7ZMXZe.webp",
	"width": 1100,
	"height": 619,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/girasol-tormenta-1100.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/girasol-tormenta-1100.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/girasol-tormenta-1100.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/campo/cosecha-soja.webp
var cosecha_soja_default = new Proxy({
	"src": "/assets/cosecha-soja.DhaELixS.webp",
	"width": 1920,
	"height": 1440,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/cosecha-soja.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/cosecha-soja.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/cosecha-soja.webp");
	}
	return target[name];
} });
//#endregion
//#region src/assets/campo/cosecha-soja-1100.webp
var cosecha_soja_1100_default = new Proxy({
	"src": "/assets/cosecha-soja-1100.BeRb2SO_.webp",
	"width": 1100,
	"height": 825,
	"format": "webp"
}, { get(target, name, receiver) {
	if (name === "clone") return structuredClone(target);
	if (name === "fsPath") return "C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/cosecha-soja-1100.webp";
	if (target[name] !== void 0 && globalThis.astroAsset) {
		globalThis.astroAsset.referencedImages?.add("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/cosecha-soja-1100.webp");
		globalThis.astroAsset.recordReferencedImage?.("C:/Users/Tomas Abrate/Proyectos/RindePlus/Landing/src/assets/campo/cosecha-soja-1100.webp");
	}
	return target[name];
} });
//#endregion
//#region src/components/HomePage.jsx
var BENEFIT_PHOTOS = [
	{
		id: "lote",
		src: pampa_avion_default,
		srcSm: pampa_avion_1100_default,
		w: 1100,
		pos: "50% 50%"
	},
	{
		id: "detalle",
		src: soja_atardecer_default,
		srcSm: soja_atardecer_1100_default,
		w: 1100,
		pos: "50% 60%"
	},
	{
		id: "cuando",
		src: girasol_tormenta_default,
		srcSm: girasol_tormenta_1100_default,
		w: 1100,
		pos: "50% 70%"
	},
	{
		id: "independiente",
		src: cosecha_soja_default,
		srcSm: cosecha_soja_1100_default,
		w: 1100,
		pos: "60% 55%"
	}
];
var HeroSection = () => {
	const { dict } = useI18n();
	const t = dict.hero;
	return /* @__PURE__ */ jsxs("div", {
		className: "rp-home__hero-inner",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "rp-home__hero-text",
			children: [
				/* @__PURE__ */ jsxs("h1", {
					className: "rp-home__hero-title rp-rise rp-d-1",
					children: [/* @__PURE__ */ jsx("span", {
						className: "rp-home__hero-title-a",
						children: t.titleA
					}), /* @__PURE__ */ jsx("span", {
						className: "rp-home__hero-title-accent",
						children: t.titleB
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "rp-home__hero-subtitle rp-rise rp-d-3",
					children: t.subtitle
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "rp-home__hero-ctas rp-fade-in rp-d-4",
					children: [/* @__PURE__ */ jsxs("a", {
						href: whatsappUrl(dict.whatsapp.message),
						target: "_blank",
						rel: "noopener noreferrer",
						className: "rp-boton rp-boton--primario rp-home__hero-cta",
						children: [/* @__PURE__ */ jsx(FaWhatsapp, { "aria-hidden": "true" }), t.ctaTalk]
					}), /* @__PURE__ */ jsxs("a", {
						href: "#funcionalidades",
						className: "rp-boton rp-boton--secundario rp-home__hero-cta rp-home__hero-cta--bajar",
						children: [t.ctaCampaign, /* @__PURE__ */ jsx(PiArrowDownBold, { "aria-hidden": "true" })]
					})]
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "rp-home__hero-visual rp-fade-in rp-d-3",
			children: /* @__PURE__ */ jsx(LoteMap, {
				aria: t.mapAria,
				avisos: t.avisos
			})
		})]
	});
};
var SLIDE_MS = 12e3;
var PIEZAS = {
	lote: FichaLote,
	detalle: Tablero,
	cuando: (p) => /* @__PURE__ */ jsx(Alertas, {
		...p,
		cuantas: 2
	}),
	independiente: Fertilizacion
};
var BenefitsSection = () => {
	const t = useI18n().dict.benefits;
	const ref = useRef(null);
	const touchX = useRef(null);
	const [active, setActive] = useState(0);
	const [visible, setVisible] = useState(false);
	const [autoplay, setAutoplay] = useState(true);
	const running = autoplay && visible;
	const n = BENEFIT_PHOTOS.length;
	const go = (i) => setActive((i + n) % n);
	useEffect(() => {
		const el = ref.current;
		if (!el) return void 0;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoplay(false);
		let inView = false;
		const sync = () => setVisible(inView && !document.hidden);
		const io = new IntersectionObserver(([e]) => {
			inView = e.isIntersecting;
			sync();
		}, { threshold: .15 });
		io.observe(el);
		document.addEventListener("visibilitychange", sync);
		return () => {
			io.disconnect();
			document.removeEventListener("visibilitychange", sync);
		};
	}, []);
	useEffect(() => {
		if (!running) return void 0;
		const id = setTimeout(() => setActive((a) => (a + 1) % n), SLIDE_MS);
		return () => clearTimeout(id);
	}, [
		running,
		active,
		n
	]);
	const onKeyDown = (e) => {
		if (e.key === "ArrowRight") {
			e.preventDefault();
			go(active + 1);
		}
		if (e.key === "ArrowLeft") {
			e.preventDefault();
			go(active - 1);
		}
	};
	const onTouchStart = (e) => {
		touchX.current = {
			x: e.touches[0].clientX,
			y: e.touches[0].clientY
		};
	};
	const onTouchEnd = (e) => {
		if (touchX.current == null) return;
		const dx = e.changedTouches[0].clientX - touchX.current.x;
		const dy = e.changedTouches[0].clientY - touchX.current.y;
		touchX.current = null;
		if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(active + (dx < 0 ? 1 : -1));
	};
	return /* @__PURE__ */ jsxs("section", {
		ref,
		className: "rp-porque",
		id: "beneficios",
		"aria-labelledby": "porque-titulo",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "rp-porque__titulo",
			id: "porque-titulo",
			children: t.aria
		}), /* @__PURE__ */ jsxs("div", {
			className: "rp-porque__caja",
			onKeyDown,
			children: [/* @__PURE__ */ jsx("ol", {
				className: "rp-porque__lista",
				children: t.items.map((b, i) => {
					const activo = i === active;
					return /* @__PURE__ */ jsxs("li", {
						className: `rp-porque__punto${activo ? " is-active" : ""}`,
						children: [
							/* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "rp-porque__boton",
								"aria-expanded": activo,
								"aria-controls": `porque-${BENEFIT_PHOTOS[i].id}`,
								onClick: () => go(i),
								children: [/* @__PURE__ */ jsx("span", {
									className: "rp-porque__num",
									children: i + 1
								}), b.title]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "rp-porque__texto",
								id: `porque-${BENEFIT_PHOTOS[i].id}`,
								inert: !activo,
								children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
									className: "rp-porque__lead",
									children: b.copy
								}), /* @__PURE__ */ jsx("p", {
									className: "rp-porque__detalle",
									children: b.detail
								})] })
							}),
							/* @__PURE__ */ jsx("span", {
								className: `rp-porque__barra${running ? " is-running" : ""}`,
								style: { "--rp-slide-ms": `${SLIDE_MS}ms` },
								"aria-hidden": "true"
							})
						]
					}, BENEFIT_PHOTOS[i].id);
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "rp-porque__media",
				onTouchStart,
				onTouchEnd,
				children: [BENEFIT_PHOTOS.map((photo, i) => /* @__PURE__ */ jsx("img", {
					className: `rp-porque__foto${i === active ? " is-active" : ""}`,
					src: urlDe(photo.src),
					srcSet: `${urlDe(photo.srcSm)} ${photo.w}w, ${urlDe(photo.src)} 1920w`,
					sizes: "(min-width: 900px) 55vw, 100vw",
					style: { objectPosition: photo.pos },
					alt: "",
					loading: "lazy",
					decoding: "async"
				}, photo.id)), BENEFIT_PHOTOS.map((photo, i) => {
					const Pieza = PIEZAS[photo.id];
					const activo = i === active && visible;
					return /* @__PURE__ */ jsx("div", {
						className: `rp-porque__pieza rp-porque__pieza--${photo.id}${i === active ? " is-active" : ""}`,
						children: /* @__PURE__ */ jsx(Pieza, { activa: activo })
					}, `${photo.id}-${activo ? active : "x"}`);
				})]
			})]
		})]
	});
};
var FinalCta = () => {
	const { dict } = useI18n();
	const t = dict.cta;
	return /* @__PURE__ */ jsx("section", {
		className: "rp-home__cta",
		id: "contacto",
		"data-fondo-oscuro": true,
		children: /* @__PURE__ */ jsxs(Reveal, {
			className: "rp-home__cta-panel",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "rp-home__cta-title",
					children: t.title
				}),
				/* @__PURE__ */ jsx("p", {
					className: "rp-home__cta-vision",
					children: t.vision
				}),
				/* @__PURE__ */ jsxs("a", {
					href: whatsappUrl(dict.whatsapp.message),
					target: "_blank",
					rel: "noopener noreferrer",
					className: "rp-home__hero-btn rp-home__cta-btn",
					children: [/* @__PURE__ */ jsx(FaWhatsapp, { "aria-hidden": "true" }), t.button]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "rp-home__cta-hint",
					children: t.hint
				})
			]
		})
	});
};
var INSTALL_GUIDES = [{
	id: "ios",
	icon: /* @__PURE__ */ jsx(FaApple, {})
}, {
	id: "android",
	icon: /* @__PURE__ */ jsx(FaAndroid, {})
}];
var InstallAppSection = () => {
	const t = useI18n().dict.install;
	return /* @__PURE__ */ jsxs("section", {
		className: "rp-install",
		id: "instalar",
		children: [/* @__PURE__ */ jsx("div", {
			className: "rp-install__bg",
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsx(CampoInstalar, {})
		}), /* @__PURE__ */ jsxs("div", {
			className: "rp-install__inner",
			children: [/* @__PURE__ */ jsxs(Reveal, {
				className: "rp-install__header",
				children: [/* @__PURE__ */ jsxs("h2", {
					className: "rp-install__title",
					children: [t.titleA, /* @__PURE__ */ jsx("span", {
						className: "rp-install__title-accent",
						children: t.titleB
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "rp-install__subtitle",
					children: t.subtitle
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "rp-install__grid",
				children: INSTALL_GUIDES.map(({ id, icon }, i) => /* @__PURE__ */ jsx(Reveal, {
					delay: i + 1,
					children: /* @__PURE__ */ jsxs("article", {
						className: `rp-install__card rp-install__card--${id}`,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "rp-install__top",
							children: [/* @__PURE__ */ jsx("span", {
								className: "rp-install__icon",
								children: icon
							}), /* @__PURE__ */ jsx("h3", {
								className: "rp-install__name",
								children: t[id].name
							})]
						}), /* @__PURE__ */ jsx("ol", {
							className: "rp-install__steps",
							children: t[id].steps.map((step, n) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("span", {
								className: "rp-install__punto",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("div", {
								className: "rp-install__step-text",
								children: step
							})] }, n))
						})]
					})
				}, id))
			})]
		})]
	});
};
var Hero = conIdioma(HeroSection);
var Benefits = conIdioma(BenefitsSection);
var CtaFinal = conIdioma(FinalCta);
var InstallApp = conIdioma(InstallAppSection);
//#endregion
export { AguaUtil as a, AvisoWhatsApp as c, MapaNdvi as d, Tablero as f, useIntersectionObserver as g, Reveal as h, InstallApp as i, Clima as l, CampoHero as m, CtaFinal as n, Alertas as o, Ventana as p, Hero as r, AnalisisSuelo as s, Benefits as t, Fertilizacion as u };
