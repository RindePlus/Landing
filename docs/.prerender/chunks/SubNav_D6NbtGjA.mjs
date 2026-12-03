import { a as conIdioma, o as useI18n } from "./BaseLayout_7GO32ABn.mjs";
import { useEffect, useRef, useState } from "react";
import { jsx } from "react/jsx-runtime";
//#region src/components/SubNav.jsx
var SubNav = ({ items }) => {
	const t = useI18n().dict.header;
	const [visible, setVisible] = useState(false);
	const [activa, setActiva] = useState(null);
	const listaRef = useRef(null);
	useEffect(() => {
		const apertura = document.getElementById("top");
		const secciones = items.map((item) => ({
			id: item.id,
			el: document.getElementById(item.id)
		})).filter((s) => s.el);
		let ticking = false;
		const update = () => {
			ticking = false;
			const alto = window.innerHeight;
			const fin = apertura ? apertura.getBoundingClientRect().bottom : 0;
			setVisible(fin < alto * .25);
			const linea = alto * .35;
			const actual = secciones.findLast((s) => {
				const r = s.el.getBoundingClientRect();
				return r.top <= linea && r.bottom > linea;
			});
			setActiva(actual ? actual.id : null);
		};
		const onScroll = () => {
			if (ticking) return;
			ticking = true;
			window.requestAnimationFrame(update);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
		update();
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, [items]);
	useEffect(() => {
		if (!activa || !listaRef.current) return;
		const el = listaRef.current.querySelector(`[data-id="${activa}"]`);
		if (!el) return;
		const lista = listaRef.current;
		const izquierda = el.offsetLeft - (lista.clientWidth - el.offsetWidth) / 2;
		lista.scrollTo({
			left: izquierda,
			behavior: "smooth"
		});
	}, [activa]);
	const ir = (event, id) => {
		const destino = document.getElementById(id);
		if (!destino) return;
		event.preventDefault();
		window.dispatchEvent(new Event("rp:scroll-propio"));
		destino.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
		window.history.replaceState(null, "", `#${id}`);
	};
	return /* @__PURE__ */ jsx("nav", {
		className: `rp-subnav ${visible ? "rp-subnav--visible" : ""}`,
		"aria-label": t.subnav,
		"aria-hidden": !visible,
		children: /* @__PURE__ */ jsx("ul", {
			className: "rp-subnav__lista",
			ref: listaRef,
			children: items.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
				href: `#${item.id}`,
				"data-id": item.id,
				className: `rp-subnav__item ${activa === item.id ? "rp-subnav__item--activa" : ""}`,
				"aria-current": activa === item.id ? "location" : void 0,
				tabIndex: visible ? void 0 : -1,
				onClick: (event) => ir(event, item.id),
				children: item.label
			}) }, item.id))
		})
	});
};
var SubNav_default = conIdioma(SubNav);
//#endregion
export { SubNav_default as t };
