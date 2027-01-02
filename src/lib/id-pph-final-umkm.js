// PPh Final UMKM 0,5% (PP 20/2026, berlaku 22 April 2026, mengubah
// PP 55/2022). Diperiksa 2 Januari 2027 terhadap sumber resmi DJP
// (pajak.go.id) dan FAQ PP 20/2026.
// Ringkasan aturan yang dipakai kalkulator:
// - Tarif 0,5% x peredaran bruto (omzet), batas omzet Rp4,8 miliar/tahun.
//   Melewati batas: tahun pajak berikutnya tarif umum dan tidak dapat
//   kembali ke 0,5% (Pasal 57 ayat (4); konfirmasi ke DJP).
// - Orang pribadi: tanpa batas waktu, omzet Rp500 juta pertama/tahun bebas.
// - PT perorangan: tanpa batas waktu (pengecualian jasa keahlian yang sama
//   dengan pendirinya).
// - Koperasi: 4 tahun pajak sejak tahun terdaftar.
// - CV/firma/BUMDes: 4 tahun pajak, PT biasa: 3 tahun pajak — hanya masa
//   transisi bagi yang sudah memakai sebelum 22 April 2026; terdaftar
//   22 April 2026 atau sesudahnya tidak dapat masuk.
// - Penghasilan dari pekerjaan bebas dikecualikan.
// - Terdaftar sebelum Juli 2018: jangka waktu dihitung sejak 2018.

export const OMZET_MAKS = 4800000000;
export const BEBAS_OP = 500000000;
export const TARIF_FINAL = 0.005;

const TANPA_BATAS = new Set(['orang-pribadi', 'pt-perorangan']);
const TRANSISI_SAJA = new Set(['cv', 'firma', 'pt-biasa', 'bumdes']);
const JANGKA_TAHUN = { koperasi: 4, cv: 4, firma: 4, bumdes: 4, 'pt-biasa': 3 };

// bentuk: 'orang-pribadi' | 'pt-perorangan' | 'koperasi' | 'cv' | 'firma'
//         | 'pt-biasa' | 'bumdes'
// terdaftarSetelah22042026: hanya relevan bila tahunTerdaftar === 2026.
export function pphFinalUmkm({
  bentuk = 'orang-pribadi',
  tahunTerdaftar = 2027,
  terdaftarSetelah22042026 = false,
  omzetSetahun = 0,
  pekerjaanBebas = false,
  tahunPajak = 2027,
} = {}) {
  const omzet = Math.max(0, Number(omzetSetahun) || 0);
  const terdaftar = Math.floor(Number(tahunTerdaftar) || tahunPajak);
  const tanpaBatas = TANPA_BATAS.has(bentuk);

  let tahunTerakhir = null; // null = tanpa batas waktu / tidak pernah bisa
  let tidakPernahBisa = false;
  if (!tanpaBatas) {
    if (TRANSISI_SAJA.has(bentuk) && (terdaftar > 2026 || (terdaftar === 2026 && terdaftarSetelah22042026))) {
      tidakPernahBisa = true;
    } else {
      const mulai = terdaftar <= 2018 ? 2018 : terdaftar;
      tahunTerakhir = mulai + JANGKA_TAHUN[bentuk] - 1;
    }
  }

  const lewatBatasOmzet = omzet > OMZET_MAKS;
  const bisaTahunIni = !pekerjaanBebas && !tidakPernahBisa
    && (tanpaBatas || tahunPajak <= tahunTerakhir);

  const dasarKena = bentuk === 'orang-pribadi' ? Math.max(0, omzet - BEBAS_OP) : omzet;
  const pajakSetahun = bisaTahunIni ? dasarKena * TARIF_FINAL : null;

  return {
    bentuk,
    tahunPajak,
    tanpaBatas,
    tidakPernahBisa,
    tahunTerakhir,
    bisaTahunIni,
    lewatBatasOmzet,
    omzet,
    dasarKena: bisaTahunIni ? dasarKena : null,
    pajakSetahun,
    rataRataSebulan: pajakSetahun === null ? null : pajakSetahun / 12,
  };
}
