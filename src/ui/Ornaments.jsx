import React from "react";
import { TRACED } from "./tracedArt";

// =====================================================================
// Hiasan vektor untuk halaman awal.
//
// Ilustrasinya adalah path SVG hasil penjiplakan dari desain referensi
// (lihat tracedArt.js), jadi tetap vektor murni: tanpa gambar, tanpa
// tekstur raster. Semua hiasan berada di belakang isi, tidak bisa
// disentuh (pointer-events: none) dan disembunyikan dari pembaca layar.
// =====================================================================

// Warna acuan desain halaman awal.
export const DASH = {
  canvas: "#F4F1E8",
  canvasSoft: "#FAF8F1",
  ink: "#203F32",
  stok: "#243653",
  kas: "#17452F",
  agenda: "#15504B",
  terracotta: "#C66A22",
  amber: "#E9952E",
  muted: "#68716D",
  cardMuted: "#D7E0DD",
};

// Satu font tampilan (judul) dan satu font UI untuk seluruh aplikasi.
export const DISPLAY_FONT = "'DM Serif Display', Georgia, serif";
export const UI_FONT = "'Inter', system-ui, sans-serif";

export const DASH_CARD_SHADOW = "0 10px 24px rgba(24,39,31,0.10)";
export const DASH_BUTTON_SHADOW = "0 5px 16px rgba(24,39,31,0.10)";

// Desain referensi digambar 2,18 kali lebih besar dari ukuran layar HP
// 390 px, jadi ilustrasi diperkecil dengan angka yang sama.
const SCALE = 2.18;

// Pudar di tepi kiri/atas supaya potongan ilustrasi menyatu dengan latar
// dan tidak meninggalkan garis lurus.
function artMarkup(id, art, fadeLeft, fadeTop) {
  const { w, h, inner } = art;
  let defs = "";
  let body = inner;
  if (fadeLeft) {
    defs += `<linearGradient id="${id}gl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${fadeLeft}" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${id}ml" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="url(#${id}gl)"/></mask>`;
    body = `<g mask="url(#${id}ml)">${body}</g>`;
  }
  if (fadeTop) {
    defs += `<linearGradient id="${id}gt" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${fadeTop}"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${id}mt" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="url(#${id}gt)"/></mask>`;
    body = `<g mask="url(#${id}mt)">${body}</g>`;
  }
  return defs ? `<defs>${defs}</defs>${body}` : body;
}

function Art({ id, art, fadeLeft = 0, fadeTop = 0, style, preserveAspectRatio }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${art.w} ${art.h}`}
      preserveAspectRatio={preserveAspectRatio}
      style={{ position: "absolute", pointerEvents: "none", ...style }}
      dangerouslySetInnerHTML={{ __html: artMarkup(id, art, fadeLeft, fadeTop) }}
    />
  );
}

const cardArt = (id, art) => (
  <Art
    id={id}
    art={art}
    fadeLeft={90}
    fadeTop={8}
    style={{ right: 0, bottom: 0, width: art.w / SCALE, height: art.h / SCALE }}
  />
);

// ---------------------------------------------------------------------
// Pemandangan di belakang header: matahari, burung, rumah, pepohonan.
// Berada di sisi kanan, jauh dari kapsul tanggal dan tombol. Bagian
// bawahnya rata dengan tepi atas kartu pertama (jarak = bottomOffset).
// ---------------------------------------------------------------------
export function HeaderScene({ bottomOffset = "40px" }) {
  const art = TRACED.scene;
  return (
    <Art
      id="dscene"
      art={art}
      fadeLeft={70}
      fadeTop={14}
      style={{ right: -20, bottom: `calc(-1 * ${bottomOffset})`, width: art.w / SCALE, height: art.h / SCALE }}
    />
  );
}

// Hiasan per kartu, dijangkarkan ke sudut kanan bawah kartu (kartunya
// sendiri yang memotong sudut membulat).
export function CardDecorationStock() {
  return cardArt("dstok", TRACED.stok);
}

export function CardDecorationFinance() {
  return cardArt("dkas", TRACED.kas);
}

export function CardDecorationAgenda() {
  return cardArt("dagenda", TRACED.agenda);
}

// Bukit dan daun di dasar halaman, di belakang kartu terakhir.
export function BottomLeaves() {
  const art = TRACED.bottom;
  return (
    <Art
      id="dbottom"
      art={art}
      preserveAspectRatio="xMidYMax slice"
      style={{ left: 0, right: 0, bottom: 0, width: "100%", height: art.h / SCALE }}
    />
  );
}
