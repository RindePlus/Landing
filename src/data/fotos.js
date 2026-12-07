// Fotos de campo de la home (Wikimedia Commons), recortadas (la del avión,
// con el tinte azul de la altura corregido) y en dos
// tamaños (src/components/FotoCampo.jsx). Sus licencias Creative Commons
// piden autor, licencia y enlace: van en un renglón al pie del footer, en el
// orden de dict.credits.photos (título de cada foto).
import pampaAvion from '../assets/campo/pampa-avion.webp';
import pampaAvionChica from '../assets/campo/pampa-avion-1200.webp';
import sojaAtardecer from '../assets/campo/soja-atardecer.webp';
import sojaAtardecerChica from '../assets/campo/soja-atardecer-1200.webp';
import maizDirecta from '../assets/campo/maiz-directa.webp';
import maizSequia from '../assets/campo/maiz-sequia.webp';
import pulverizadoraSoja from '../assets/campo/pulverizadora-soja.webp';

// Lotes de la pampa desde el avión: de fondo en Impacto.
export const FOTO_PAMPA = { grande: pampaAvion, chica: pampaAvionChica, ancho: 2400 };
// Soja al atardecer: «Hablemos de tus lotes».
export const FOTO_SOJA = { grande: sojaAtardecer, chica: sojaAtardecerChica, ancho: 2048 };

// VigIA: una foto arriba de cada punto, en el orden de dict.vigia.puntos
// (maíz en directa y pulverizadora, de la landing de VigIA BioEstrés,
// 800 × 1000; maíz con estrés por sequía, recortado a 960 × 600).
export const FOTOS_VIGIA = [maizDirecta, maizSequia, pulverizadoraSoja];

export const FOTOS = [
  { autor: 'Murray Foubister', licencia: 'CC BY-SA 2.0', href: 'https://commons.wikimedia.org/wiki/File:Flight_from_Buenos_Aires_to_San_Carlos_de_Bariloche,_Argentina_-_mostly_flat_and_virtually_treeless_all_the_way_-_(24815628019).jpg' },
  { autor: 'Alfonso', licencia: 'CC BY-SA 3.0', href: 'https://commons.wikimedia.org/wiki/File:Sembrado_de_soja_en_argentina.jpg' },
  { autor: 'Tiago Firmino Boaventura', licencia: 'CC BY 3.0', href: 'https://commons.wikimedia.org/wiki/File:Milho_transg%C3%AAnico_(Bt)_em_est%C3%A1gio_de_desenvolvimento_V3,_no_Sistema_de_Plantio_direto_(SPD),_na_regi%C3%A3o_do_Alto_Parana%C3%ADba_no_munic%C3%ADpio_de_Arapu%C3%A1_MG_-_panoramio.jpg' },
  { autor: 'CraneStation', licencia: 'CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:Drought-stressed_corn,_western_Tennessee-Kentucky_border.jpg' },
  // El autor pide este crédito exacto.
  { autor: 'United Soybean Board / Soybean Checkoff', licencia: 'CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:20160728-13_sprayer-b-roll-3840_(33187494068).jpg' },
];
