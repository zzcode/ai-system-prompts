// Indonesia tools (Phase 12 country clusters): gaji bersih (PPh 21 TER +
// BPJS), terbilang rupiah, and surat (lamaran / resign / izin) generators.
// Pure functions, unit-tested with the spec vectors in
// ~/workspace/kodatools-spec-id-br.md (section 1).
//
// TER tables: PP 58/2023 annex / PMK 168/2023, transcribed 14 Dec 2026 and
// cross-checked row by row against two independent full reproductions of
// the annex (akuntansimandiri.com and asiacruit.com, both crawled
// 2026-12-14) plus the spec anchors (Rp6jt/8jt/10jt/15jt/25jt/50jt).
// A = 44 layers, B = 40, C = 41; rates 0%..34%.
// BPJS JP wage cap Rp11.086.300/month from Mar 2026 is a dated config
// value (secondary sources citing BPJS Ketenagakerjaan circular
// B/1226/022026); the cap is revised every March — verify before reuse.

export const BPJS = {
  kesehatanKaryawan: 0.01,
  kesehatanPerusahaan: 0.04,
  batasKesehatan: 12_000_000,
  jhtKaryawan: 0.02,
  jhtPerusahaan: 0.037, // not part of TER gross
  jpKaryawan: 0.01,
  jpPerusahaan: 0.02, // not part of TER gross
  batasJp: 11_086_300, // effective 1 Mar 2026, revised every March
  batasJpBerlaku: '2026-03-01',
  jkmPerusahaan: 0.003,
  // JKK employer rates by risk class I..V (PP 44/2015).
  jkkPerusahaan: [0.0024, 0.0054, 0.0089, 0.0127, 0.0174],
};

// PTKP status -> annual PTKP + TER category (status at start of tax year).
export const STATUS_PTKP = {
  'TK/0': { ptkp: 54_000_000, kategori: 'A' },
  'TK/1': { ptkp: 58_500_000, kategori: 'A' },
  'K/0': { ptkp: 58_500_000, kategori: 'A' },
  'TK/2': { ptkp: 63_000_000, kategori: 'B' },
  'K/1': { ptkp: 63_000_000, kategori: 'B' },
  'TK/3': { ptkp: 67_500_000, kategori: 'B' },
  'K/2': { ptkp: 67_500_000, kategori: 'B' },
  'K/3': { ptkp: 72_000_000, kategori: 'C' },
};

// [monthly gross upper bound (inclusive), TER rate in percent]
export const TABEL_TER = {
  A: [
    [5_400_000, 0], [5_650_000, 0.25], [5_950_000, 0.5], [6_300_000, 0.75],
    [6_750_000, 1], [7_500_000, 1.25], [8_550_000, 1.5], [9_650_000, 1.75],
    [10_050_000, 2], [10_350_000, 2.25], [10_700_000, 2.5], [11_050_000, 3],
    [11_600_000, 3.5], [12_500_000, 4], [13_750_000, 5], [15_100_000, 6],
    [16_950_000, 7], [19_750_000, 8], [24_150_000, 9], [26_450_000, 10],
    [28_000_000, 11], [30_050_000, 12], [32_400_000, 13], [35_400_000, 14],
    [39_100_000, 15], [43_850_000, 16], [47_800_000, 17], [51_400_000, 18],
    [56_300_000, 19], [62_200_000, 20], [68_600_000, 21], [77_500_000, 22],
    [89_000_000, 23], [103_000_000, 24], [125_000_000, 25], [157_000_000, 26],
    [206_000_000, 27], [337_000_000, 28], [454_000_000, 29], [550_000_000, 30],
    [695_000_000, 31], [910_000_000, 32], [1_400_000_000, 33], [Infinity, 34],
  ],
  B: [
    [6_200_000, 0], [6_500_000, 0.25], [6_850_000, 0.5], [7_300_000, 0.75],
    [9_200_000, 1], [10_750_000, 1.5], [11_250_000, 2], [11_600_000, 2.5],
    [12_600_000, 3], [13_600_000, 4], [14_950_000, 5], [16_400_000, 6],
    [18_450_000, 7], [21_850_000, 8], [26_000_000, 9], [27_700_000, 10],
    [29_350_000, 11], [31_450_000, 12], [33_950_000, 13], [37_100_000, 14],
    [41_100_000, 15], [45_800_000, 16], [49_500_000, 17], [53_800_000, 18],
    [58_500_000, 19], [64_000_000, 20], [71_000_000, 21], [80_000_000, 22],
    [93_000_000, 23], [109_000_000, 24], [129_000_000, 25], [163_000_000, 26],
    [211_000_000, 27], [374_000_000, 28], [459_000_000, 29], [555_000_000, 30],
    [704_000_000, 31], [957_000_000, 32], [1_405_000_000, 33], [Infinity, 34],
  ],
  C: [
    [6_600_000, 0], [6_950_000, 0.25], [7_350_000, 0.5], [7_800_000, 0.75],
    [8_850_000, 1], [9_800_000, 1.25], [10_950_000, 1.5], [11_200_000, 1.75],
    [12_050_000, 2], [12_950_000, 3], [14_150_000, 4], [15_550_000, 5],
    [17_050_000, 6], [19_500_000, 7], [22_700_000, 8], [26_600_000, 9],
    [28_100_000, 10], [30_100_000, 11], [32_600_000, 12], [35_400_000, 13],
    [38_900_000, 14], [43_000_000, 15], [47_400_000, 16], [51_200_000, 17],
    [55_800_000, 18], [60_400_000, 19], [66_700_000, 20], [74_500_000, 21],
    [83_200_000, 22], [95_600_000, 23], [110_000_000, 24], [134_000_000, 25],
    [169_000_000, 26], [221_000_000, 27], [390_000_000, 28], [463_000_000, 29],
    [561_000_000, 30], [709_000_000, 31], [965_000_000, 32], [1_419_000_000, 33],
    [Infinity, 34],
  ],
};

function num(value, name) {
  const n = Number(value);
  if (!Number.isFinite(n)) throw new Error(`${name} harus berupa angka.`);
  return n;
}
const rp = (n) => Math.round(n);

/** TER rate (percent) for a category 'A'|'B'|'C' and monthly gross. */
export function tarifTer(kategori, brutoSebulan) {
  const tabel = TABEL_TER[kategori];
  if (!tabel) throw new Error('Kategori TER harus A, B, atau C.');
  const bruto = num(brutoSebulan, 'Penghasilan bruto');
  if (bruto < 0) throw new Error('Penghasilan bruto tidak boleh negatif.');
  for (const [batas, tarif] of tabel) if (bruto <= batas) return tarif;
  return 34;
}

/** TER rate (percent) by PTKP status, e.g. tarifTerStatus('TK/0', 8000000). */
export function tarifTerStatus(status, brutoSebulan) {
  const s = STATUS_PTKP[status];
  if (!s) throw new Error(`Status PTKP tidak dikenal: ${status}`);
  return tarifTer(s.kategori, brutoSebulan);
}

/** Article 17 progressive annual tax on PKP (UU HPP brackets). */
export function pajakPasal17(pkp) {
  let sisa = Math.max(0, num(pkp, 'PKP'));
  const lapisan = [
    [60_000_000, 0.05], [190_000_000, 0.15], [250_000_000, 0.25],
    [4_500_000_000, 0.3], [Infinity, 0.35],
  ];
  let pajak = 0;
  for (const [lebar, tarif] of lapisan) {
    const kena = Math.min(sisa, lebar);
    pajak += kena * tarif;
    sisa -= kena;
    if (sisa <= 0) break;
  }
  return rp(pajak);
}

/**
 * Net salary for a permanent employee, gross method (tax borne by the
 * employee). Jan-Nov withholding uses TER on gross including employer
 * BPJS Kesehatan/JKK/JKM premiums; employer JHT/JP are excluded.
 * `bonusThr` is treated as paid once in a Jan-Nov month for the December
 * reconciliation preview; the monthly result shows that bonus month.
 * December preview assumes the same regular pay all 12 months.
 */
export function gajiBersih({
  gajiPokok, tunjanganTetap = 0, tunjanganTidakTetap = 0, bonusThr = 0,
  status = 'TK/0', kelasJkk = 1,
} = {}) {
  const pokok = num(gajiPokok, 'Gaji pokok');
  const tetap = num(tunjanganTetap, 'Tunjangan tetap');
  const tidakTetap = num(tunjanganTidakTetap, 'Tunjangan tidak tetap');
  const bonus = num(bonusThr, 'Bonus/THR');
  if ([pokok, tetap, tidakTetap, bonus].some((v) => v < 0)) {
    throw new Error('Gaji dan tunjangan tidak boleh negatif.');
  }
  const s = STATUS_PTKP[status];
  if (!s) throw new Error(`Status PTKP tidak dikenal: ${status}`);
  const jkkRate = BPJS.jkkPerusahaan[kelasJkk - 1];
  if (jkkRate === undefined) throw new Error('Kelas JKK harus 1 sampai 5.');

  const upahBpjs = pokok + tetap;
  const kesehatanKaryawan = rp(BPJS.kesehatanKaryawan * Math.min(upahBpjs, BPJS.batasKesehatan));
  const jhtKaryawan = rp(BPJS.jhtKaryawan * upahBpjs);
  const jpKaryawan = rp(BPJS.jpKaryawan * Math.min(upahBpjs, BPJS.batasJp));
  const bpjsKaryawan = kesehatanKaryawan + jhtKaryawan + jpKaryawan;

  const premiPerusahaan =
    BPJS.kesehatanPerusahaan * Math.min(upahBpjs, BPJS.batasKesehatan) +
    jkkRate * upahBpjs +
    BPJS.jkmPerusahaan * upahBpjs;

  const brutoReguler = pokok + tetap + tidakTetap + premiPerusahaan;
  const brutoBulanBonus = brutoReguler + bonus;
  const tarif = tarifTer(s.kategori, brutoBulanBonus);
  const pph21 = rp((brutoBulanBonus * tarif) / 100);
  const penghasilanTunai = pokok + tetap + tidakTetap + bonus;
  const bersih = penghasilanTunai - bpjsKaryawan - pph21;

  // December (final tax period) reconciliation preview.
  const brutoSetahun = brutoReguler * 12 + bonus;
  const biayaJabatan = Math.min(0.05 * brutoSetahun, 6_000_000);
  const iuranPensiunSetahun = (jhtKaryawan + jpKaryawan) * 12;
  const pkpMentah = brutoSetahun - biayaJabatan - iuranPensiunSetahun - s.ptkp;
  const pkp = Math.max(0, Math.floor(pkpMentah / 1000) * 1000);
  const pphSetahun = pajakPasal17(pkp);
  const tarifReguler = tarifTer(s.kategori, brutoReguler);
  const pphReguler = rp((brutoReguler * tarifReguler) / 100);
  // 11 TER months: 10 regular + 1 bonus month (bonus 0 => 11 regular).
  const pphJanNov = pphReguler * 10 + pph21;
  const pphDesember = pphSetahun - pphJanNov; // negative = over-withheld
  const bersihDesember = pokok + tetap + tidakTetap - bpjsKaryawan - pphDesember;

  return {
    status, kategori: s.kategori, ptkp: s.ptkp,
    upahBpjs, kesehatanKaryawan, jhtKaryawan, jpKaryawan, bpjsKaryawan,
    premiPerusahaan: rp(premiPerusahaan),
    brutoTer: rp(brutoBulanBonus), brutoReguler: rp(brutoReguler),
    tarifTer: tarif, tarifTerReguler: tarifReguler,
    pph21, pphReguler, penghasilanTunai, gajiBersih: bersih,
    desember: {
      brutoSetahun: rp(brutoSetahun), biayaJabatan: rp(biayaJabatan),
      iuranPensiunSetahun, pkp, pphSetahun, pphJanNov, pphDesember,
      gajiBersihDesember: bersihDesember,
    },
  };
}

// ---------------------------------------------------------------- terbilang

const SATUAN = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
const SKALA = ['', 'ribu', 'juta', 'miliar', 'triliun'];

function tigaDigit(n) {
  const kata = [];
  const ratus = Math.floor(n / 100);
  const sisa = n % 100;
  if (ratus === 1) kata.push('seratus');
  else if (ratus > 1) kata.push(`${SATUAN[ratus]} ratus`);
  if (sisa === 10) kata.push('sepuluh');
  else if (sisa === 11) kata.push('sebelas');
  else if (sisa > 11 && sisa < 20) kata.push(`${SATUAN[sisa - 10]} belas`);
  else if (sisa >= 20) {
    kata.push(`${SATUAN[Math.floor(sisa / 10)]} puluh`);
    if (sisa % 10) kata.push(SATUAN[sisa % 10]);
  } else if (sisa > 0) kata.push(SATUAN[sisa]);
  return kata.join(' ');
}

function bilanganKeKata(n) {
  if (n === 0) return 'nol';
  const grup = [];
  let sisa = n;
  while (sisa > 0) { grup.push(sisa % 1000); sisa = Math.floor(sisa / 1000); }
  const kata = [];
  for (let i = grup.length - 1; i >= 0; i--) {
    if (grup[i] === 0) continue;
    if (i === 1 && grup[i] === 1) kata.push('seribu');
    else kata.push(tigaDigit(grup[i]) + (SKALA[i] ? ` ${SKALA[i]}` : ''));
  }
  return kata.join(' ');
}

/**
 * Parse an Indonesian-formatted amount: dots are thousand separators,
 * comma is the decimal separator ("1.250.500,50"). Plain numbers pass
 * through. Returns { bulat, sen } with sen 0..99.
 */
export function parseNominalId(input) {
  if (typeof input === 'number') {
    if (!Number.isFinite(input) || input < 0) throw new Error('Nominal tidak valid.');
    const bulat = Math.floor(input);
    return { bulat, sen: Math.round((input - bulat) * 100) };
  }
  const teks = String(input).trim().replace(/^rp\.?\s*/i, '').replace(/\s/g, '');
  if (!/^\d{1,3}(\.\d{3})*(,\d{1,2})?$|^\d+(,\d{1,2})?$/.test(teks)) {
    throw new Error('Format nominal tidak dikenal. Contoh: 1.250.500 atau 900.500,50.');
  }
  const [bulatTeks, senTeks = ''] = teks.split(',');
  return {
    bulat: Number(bulatTeks.replace(/\./g, '')),
    sen: senTeks ? Number(senTeks.padEnd(2, '0')) : 0,
  };
}

/**
 * Amount in words, EYD style: seratus/seribu/sebelas, satu juta,
 * miliar/triliun, sen after rupiah.
 * Options: rupiah (default true), kapital: 'kecil'|'awal'|'tiap-kata',
 * kwitansi: wrap as "# ... #".
 */
export function terbilang(input, { rupiah = true, kapital = 'kecil', kwitansi = false } = {}) {
  const { bulat, sen } = parseNominalId(input);
  if (bulat > 999_999_999_999_999) throw new Error('Nominal maksimum 999 triliun.');
  let hasil = bilanganKeKata(bulat);
  if (rupiah) hasil += ' rupiah';
  if (sen > 0) hasil += ` ${bilanganKeKata(sen)} sen`;
  if (kapital === 'awal') hasil = hasil.charAt(0).toUpperCase() + hasil.slice(1);
  else if (kapital === 'tiap-kata') {
    hasil = hasil.split(' ').map((k) => k.charAt(0).toUpperCase() + k.slice(1)).join(' ');
  }
  return kwitansi ? `# ${hasil} #` : hasil;
}

// ---------------------------------------------------------------- formatting

export function formatRupiah(n) {
  const v = rp(num(n, 'Nominal'));
  const tanda = v < 0 ? '-' : '';
  return `${tanda}Rp${Math.abs(v).toLocaleString('id-ID')}`;
}

export function formatPersenId(n) {
  return `${Number(n).toLocaleString('id-ID', { maximumFractionDigits: 2 })}%`;
}

const BULAN_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
  'Agustus', 'September', 'Oktober', 'November', 'Desember'];

/** '2026-12-14' -> '14 Desember 2026'. Empty/invalid returns ''. */
export function formatTanggalId(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return '';
  const bulan = BULAN_ID[Number(m[2]) - 1];
  if (!bulan) return '';
  return `${Number(m[3])} ${bulan} ${m[1]}`;
}

// ---------------------------------------------------------------- surat

const isi = (v, placeholder) => (String(v ?? '').trim() || placeholder);

/** Days between letter date and last working day; PP 35/2021 asks >= 30. */
export function cekNoticeResign(tanggalSuratIso, tanggalTerakhirIso) {
  const a = Date.parse(tanggalSuratIso);
  const b = Date.parse(tanggalTerakhirIso);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return { hari: null, cukup30: null };
  const hari = Math.round((b - a) / 86_400_000);
  return { hari, cukup30: hari >= 30 };
}

/**
 * Original letter templates. jenis: 'lamaran' | 'resign' | 'izin';
 * gaya: 'formal' | 'singkat'. Empty fields become [placeholders] so a
 * copied draft never silently carries sample names.
 */
export function buatSurat({
  jenis = 'lamaran', gaya = 'formal', kota, tanggal, kepada, perusahaan,
  nama, jabatan, posisi, sumberLowongan, pendidikan, pengalaman,
  freshGraduate = false, tanggalTerakhir, alasan, lampiran = [],
  tanggalIzin, keperluan, telepon, email,
} = {}) {
  const kop = `${isi(kota, '[Kota]')}, ${isi(tanggal, '[tanggal]')}`;
  const tujuan = [
    'Kepada Yth.',
    isi(kepada, '[Nama/Jabatan penerima]'),
    isi(perusahaan, '[Nama perusahaan]'),
    'di tempat',
  ].join('\n');
  const tandaTangan = ['Hormat saya,', '', '', isi(nama, '[Nama lengkap]')].join('\n');
  const kontak = [telepon, email].map((v) => String(v ?? '').trim()).filter(Boolean).join(' · ');

  if (jenis === 'lamaran') {
    const latar = freshGraduate
      ? `Saya lulusan ${isi(pendidikan, '[pendidikan terakhir, jurusan, dan institusi]')}. Selama kuliah/sekolah saya aktif dalam kegiatan yang melatih ketelitian, kerja sama tim, dan tanggung jawab, dan saya siap belajar cepat untuk kebutuhan posisi ini.`
      : `Latar belakang saya ${isi(pendidikan, '[pendidikan terakhir]')}${pengalaman ? ` dengan pengalaman ${String(pengalaman).trim()}` : ''}. Pengalaman tersebut membuat saya terbiasa bekerja rapi, tepat waktu, dan berorientasi pada hasil.`;
    const berkas = lampiran.length
      ? `\n\nSebagai bahan pertimbangan, saya lampirkan:\n${lampiran.map((l, i) => `${i + 1}. ${l}`).join('\n')}`
      : '';
    if (gaya === 'singkat') {
      return `${kop}\n\n${tujuan}\n\nPerihal: Lamaran pekerjaan — ${isi(posisi, '[posisi]')}\n\nDengan hormat,\n\nSaya, ${isi(nama, '[Nama lengkap]')}, bermaksud melamar posisi ${isi(posisi, '[posisi]')} di ${isi(perusahaan, '[Nama perusahaan]')}${sumberLowongan ? ` berdasarkan informasi dari ${String(sumberLowongan).trim()}` : ''}. ${latar}${berkas}\n\nSaya berharap dapat menjelaskan kualifikasi saya lebih lanjut dalam wawancara. Terima kasih atas perhatian Bapak/Ibu.${kontak ? `\n\nKontak: ${kontak}` : ''}\n\n${tandaTangan}`;
    }
    return `${kop}\n\n${tujuan}\n\nPerihal: Lamaran pekerjaan untuk posisi ${isi(posisi, '[posisi]')}\n\nDengan hormat,\n\nBerdasarkan informasi lowongan${sumberLowongan ? ` dari ${String(sumberLowongan).trim()}` : ''}, saya yang bertanda tangan di bawah ini:\n\nNama: ${isi(nama, '[Nama lengkap]')}\nPendidikan: ${isi(pendidikan, '[Pendidikan terakhir]')}${kontak ? `\nKontak: ${kontak}` : ''}\n\nbermaksud mengajukan lamaran untuk posisi ${isi(posisi, '[posisi]')} di ${isi(perusahaan, '[Nama perusahaan]')}.\n\n${latar}${berkas}\n\nDemikian surat lamaran ini saya sampaikan. Saya sangat berharap Bapak/Ibu berkenan memberikan kesempatan wawancara agar saya dapat menjelaskan potensi dan kesiapan saya secara langsung. Atas perhatian Bapak/Ibu, saya ucapkan terima kasih.\n\n${tandaTangan}`;
  }

  if (jenis === 'resign') {
    const alasanTeks = String(alasan ?? '').trim();
    if (gaya === 'singkat') {
      return `${kop}\n\n${tujuan}\n\nPerihal: Pengunduran diri\n\nDengan hormat,\n\nSaya, ${isi(nama, '[Nama lengkap]')}, ${isi(jabatan, '[jabatan/divisi]')}, mengajukan pengunduran diri dari ${isi(perusahaan, '[Nama perusahaan]')} terhitung mulai ${isi(tanggalTerakhir, '[tanggal terakhir bekerja]')} sebagai hari terakhir bekerja${alasanTeks ? `, dengan alasan ${alasanTeks}` : ''}. Saya akan menyelesaikan serah terima pekerjaan sebelum tanggal tersebut.\n\nTerima kasih atas kesempatan dan bimbingan selama saya bekerja di perusahaan ini.\n\n${tandaTangan}`;
    }
    return `${kop}\n\n${tujuan}\n\nPerihal: Permohonan pengunduran diri\n\nDengan hormat,\n\nSaya yang bertanda tangan di bawah ini:\n\nNama: ${isi(nama, '[Nama lengkap]')}\nJabatan/Divisi: ${isi(jabatan, '[Jabatan/divisi]')}\nPerusahaan: ${isi(perusahaan, '[Nama perusahaan]')}\n\nmelalui surat ini mengajukan permohonan pengunduran diri dari perusahaan, dengan hari terakhir bekerja pada ${isi(tanggalTerakhir, '[tanggal terakhir bekerja]')}${alasanTeks ? `. Keputusan ini saya ambil karena ${alasanTeks}` : ''}.\n\nSaya mengucapkan terima kasih atas kesempatan, kepercayaan, dan pengalaman berharga selama bekerja di perusahaan ini. Selama masa pemberitahuan, saya tetap melaksanakan kewajiban dan akan menyelesaikan serah terima pekerjaan serta aset perusahaan dengan sebaik-baiknya.\n\nDemikian surat ini saya sampaikan. Mohon kiranya Bapak/Ibu berkenan menyetujui permohonan ini dan memproses hak-hak saya sesuai ketentuan yang berlaku. Atas perhatian Bapak/Ibu, saya ucapkan terima kasih.\n\n${tandaTangan}`;
  }

  if (jenis === 'izin') {
    const perlu = isi(keperluan, '[keperluan, misalnya sakit dan perlu beristirahat]');
    if (gaya === 'singkat') {
      return `${kop}\n\n${tujuan}\n\nPerihal: Permohonan izin tidak masuk kerja\n\nDengan hormat,\n\nSaya, ${isi(nama, '[Nama lengkap]')}, ${isi(jabatan, '[jabatan/divisi]')}, mohon izin tidak masuk kerja pada ${isi(tanggalIzin, '[tanggal izin]')} karena ${perlu}. Pekerjaan mendesak akan saya koordinasikan dengan rekan satu tim.\n\nTerima kasih atas pengertian Bapak/Ibu.\n\n${tandaTangan}`;
    }
    return `${kop}\n\n${tujuan}\n\nPerihal: Permohonan izin tidak masuk kerja\n\nDengan hormat,\n\nSaya yang bertanda tangan di bawah ini:\n\nNama: ${isi(nama, '[Nama lengkap]')}\nJabatan/Divisi: ${isi(jabatan, '[Jabatan/divisi]')}\n\nmohon izin untuk tidak masuk kerja pada ${isi(tanggalIzin, '[tanggal izin]')} dikarenakan ${perlu}. Apabila diperlukan, saya bersedia melampirkan surat keterangan pendukung dan akan mengejar ketertinggalan pekerjaan setelah kembali masuk.\n\nDemikian permohonan ini saya sampaikan. Atas izin dan pengertian Bapak/Ibu, saya ucapkan terima kasih.\n\n${tandaTangan}`;
  }

  throw new Error('Jenis surat harus lamaran, resign, atau izin.');
}

/** Short WhatsApp-ready version of the same letter. */
export function suratWhatsApp(fields = {}) {
  const { jenis = 'lamaran', kepada, nama, jabatan, posisi, perusahaan,
    tanggalTerakhir, tanggalIzin, keperluan } = fields;
  const sapaan = `Selamat pagi/siang, Bapak/Ibu ${isi(kepada, '[nama penerima]')}.`;
  if (jenis === 'resign') {
    return `${sapaan} Saya ${isi(nama, '[nama]')} dari ${isi(jabatan, '[jabatan/divisi]')}. Melalui pesan ini saya menyampaikan pengunduran diri dari ${isi(perusahaan, '[perusahaan]')}, dengan hari terakhir bekerja ${isi(tanggalTerakhir, '[tanggal terakhir]')}. Surat resmi saya serahkan menyusul, dan saya siap menyelesaikan serah terima sebelum tanggal tersebut. Terima kasih atas kesempatan yang diberikan selama ini.`;
  }
  if (jenis === 'izin') {
    return `${sapaan} Saya ${isi(nama, '[nama]')} dari ${isi(jabatan, '[jabatan/divisi]')} mohon izin tidak masuk kerja pada ${isi(tanggalIzin, '[tanggal izin]')} karena ${isi(keperluan, '[keperluan]')}. Pekerjaan mendesak sudah/sedang saya koordinasikan dengan tim. Terima kasih atas pengertiannya.`;
  }
  return `${sapaan} Saya ${isi(nama, '[nama]')} bermaksud melamar posisi ${isi(posisi, '[posisi]')} di ${isi(perusahaan, '[perusahaan]')}. Surat lamaran dan berkas pendukung saya kirimkan menyusul melalui email/berkas terlampir. Terima kasih atas perhatian Bapak/Ibu.`;
}

/**
 * THR keagamaan (Permenaker 6/2016): pekerja masa kerja >= 1 bulan
 * berhak; >= 12 bulan = 1x upah sebulan (pokok + tunjangan tetap),
 * 1-12 bulan = masa kerja/12 x upah sebulan. Wajib dibayar penuh
 * paling lambat 7 hari sebelum hari raya, tidak boleh dicicil.
 * Masa kerja dihitung bulan penuh sampai tanggal hari raya (sisa hari
 * tidak diatur peraturan). PPh 21 bulan THR diperkirakan dengan TER:
 * pajak atas (bruto + THR) dikurangi pajak atas bruto biasa.
 */
export const HARI_RAYA_THR = [
  { id: 'natal-2026', nama: 'Natal 2026', tanggal: '2026-12-25' },
  { id: 'imlek-2027', nama: 'Imlek 2027', tanggal: '2027-02-06' },
  { id: 'nyepi-2027', nama: 'Nyepi 2027', tanggal: '2027-03-08' },
  { id: 'idulfitri-2027', nama: 'Idulfitri 2027 (perkiraan SKB)', tanggal: '2027-03-10' },
  { id: 'waisak-2027', nama: 'Waisak 2027', tanggal: '2027-05-20' },
  { id: 'natal-2027', nama: 'Natal 2027', tanggal: '2027-12-25' },
];
export function masaKerjaBulanPenuh(tanggalMulai, tanggalHariRaya) {
  const mulai = new Date(tanggalMulai + 'T00:00:00Z');
  const raya = new Date(tanggalHariRaya + 'T00:00:00Z');
  if (Number.isNaN(mulai.getTime()) || Number.isNaN(raya.getTime())) return 0;
  let bulan = (raya.getUTCFullYear() - mulai.getUTCFullYear()) * 12 + (raya.getUTCMonth() - mulai.getUTCMonth());
  if (raya.getUTCDate() < mulai.getUTCDate()) bulan -= 1;
  return Math.max(0, bulan);
}
export function hitungThr({ gajiPokok = 0, tunjanganTetap = 0, masaKerjaBulan = 0, tanggalHariRaya = '', status = 'TK/0', brutoSebulan = null } = {}) {
  const upahSebulan = Math.max(0, num(gajiPokok, 'Gaji pokok')) + Math.max(0, num(tunjanganTetap, 'Tunjangan tetap'));
  const masa = Math.max(0, Math.floor(num(masaKerjaBulan, 'Masa kerja')));
  const berhak = masa >= 1;
  const thr = !berhak ? 0 : masa >= 12 ? upahSebulan : Math.round(masa / 12 * upahSebulan);
  let batasBayar = '';
  const raya = new Date(tanggalHariRaya + 'T00:00:00Z');
  if (!Number.isNaN(raya.getTime())) batasBayar = new Date(raya.getTime() - 7 * 86400000).toISOString().slice(0, 10);
  const bruto = brutoSebulan == null || brutoSebulan === '' ? upahSebulan : Math.max(0, num(brutoSebulan, 'Bruto sebulan'));
  const tarifBiasa = tarifTerStatus(status, bruto);
  const tarifThr = tarifTerStatus(status, bruto + thr);
  const pajakBiasa = Math.round(bruto * tarifBiasa / 100);
  const pajakBulanThr = Math.round((bruto + thr) * tarifThr / 100);
  const tambahanPajak = Math.max(0, pajakBulanThr - pajakBiasa);
  return { upahSebulan, masaKerjaBulan: masa, berhak, thr, batasBayar, bruto, tarifBiasa, tarifThr, pajakBiasa, pajakBulanThr, tambahanPajak, thrBersih: thr - tambahanPajak };
}

// THR saat hubungan kerja berakhir sebelum hari raya, Permenaker 6/2016
// Pasal 7: PKWTT yang berakhir terhitung sejak 30 hari sebelum hari raya
// berhak THR; ayat (3) mengecualikan PKWT yang berakhir sebelum hari raya.
// Teks ayat (1) menyebut pemutusan hubungan kerja; apakah resign atas
// kemauan sendiri termasuk tidak disebut tegas — tafsir umum praktisi
// memasukkannya, jadi hasil untuk resign disajikan dua tafsir.
export function cekThrResign({ statusKerja = 'PKWTT', tanggalBerakhir = '', tanggalHariRaya = '', masaKerjaBulan = 0, upahSebulan = 0 } = {}) {
  const akhir = new Date(tanggalBerakhir + 'T00:00:00Z');
  const raya = new Date(tanggalHariRaya + 'T00:00:00Z');
  if (Number.isNaN(akhir.getTime()) || Number.isNaN(raya.getTime())) return { valid: false };
  const selisihHari = Math.round((raya - akhir) / 86400000);
  const masa = Math.max(0, Math.floor(Number(masaKerjaBulan) || 0));
  const upah = Math.max(0, Number(upahSebulan) || 0);
  const jumlah = masa >= 12 ? upah : Math.round(masa / 12 * upah);
  let hasil;
  if (masa < 1) hasil = 'belum-1-bulan';
  else if (selisihHari <= 0) hasil = 'masih-kerja';
  else if (statusKerja === 'PKWT') hasil = 'pkwt-tidak-berhak';
  else if (selisihHari <= 30) hasil = 'pkwtt-dalam-30-hari';
  else hasil = 'pkwtt-lebih-30-hari';
  return { valid: true, selisihHari, hasil, jumlah };
}

// ---------------------------------------------------------------- UMP 2027
// Upah Minimum Provinsi 2027, berlaku 1 Januari 2027. Rekap Kemnaker
// 8 Desember 2026 (disusun ulang XPND); angka resmi mengikuti keputusan
// gubernur masing-masing provinsi. Papua Tengah ditetapkan tetap sama
// dengan 2026 (Rp4.285.848) lewat Keputusan Gubernur Papua Tengah
// No. 100.3.3.1/309 Tahun 2026, ditandatangani 20 November 2026 dan
// berlaku 1 Januari 2027; UMSP sektor konstruksi Rp4.485.848. Papua
// Pegunungan Rp4.285.850 (turun 4,94% dari 2026, satu-satunya provinsi
// yang turun) menurut daftar resmi 38 provinsi Badan Komunikasi
// Pemerintah RI (Bakom) 10 Desember 2026; selisihnya hanya Rp2 di atas
// Papua Tengah.
// Diperiksa 30 Desember 2026.
export const UMP_2027 = [
  { provinsi: 'DKI Jakarta', ump2026: 5729876, ump2027: 6136941, kenaikanPersen: 7.10 },
  { provinsi: 'Papua Selatan', ump2026: 4508100, ump2027: 4771600, kenaikanPersen: 5.85 },
  { provinsi: 'Papua', ump2026: 4436283, ump2027: 4661424, kenaikanPersen: 5.07 },
  { provinsi: 'Bali', ump2026: 3207459, ump2027: 4559287, kenaikanPersen: 42.15 },
  { provinsi: 'Sulawesi Utara', ump2026: 4002630, ump2027: 4323465, kenaikanPersen: 8.02 },
  { provinsi: 'Kepulauan Bangka Belitung', ump2026: 4035000, ump2027: 4299000, kenaikanPersen: 6.54 },
  { provinsi: 'Papua Pegunungan', ump2026: 4508714, ump2027: 4285850, kenaikanPersen: -4.94 },
  { provinsi: 'Papua Tengah', ump2026: 4285848, ump2027: 4285848, kenaikanPersen: 0 },
  { provinsi: 'Sulawesi Selatan', ump2026: 3921088, ump2027: 4233913, kenaikanPersen: 7.98 },
  { provinsi: 'Kepulauan Riau', ump2026: 3879520, ump2027: 4229356, kenaikanPersen: 9.02 },
  { provinsi: 'Sumatera Selatan', ump2026: 3942963, ump2027: 4210059, kenaikanPersen: 6.77 },
  { provinsi: 'Aceh', ump2026: 3932552, ump2027: 4197134, kenaikanPersen: 6.73 },
  { provinsi: 'Papua Barat', ump2026: 3841000, ump2027: 4118000, kenaikanPersen: 7.21 },
  { provinsi: 'Kalimantan Selatan', ump2026: 3725000, ump2027: 4055221, kenaikanPersen: 8.86 },
  { provinsi: 'Kalimantan Timur', ump2026: 3762431, ump2027: 4046360, kenaikanPersen: 7.55 },
  { provinsi: 'Papua Barat Daya', ump2026: 3766000, ump2027: 4042500, kenaikanPersen: 7.34 },
  { provinsi: 'Riau', ump2026: 3780495, ump2027: 4031142, kenaikanPersen: 6.63 },
  { provinsi: 'Kalimantan Utara', ump2026: 3775243, ump2027: 4027901, kenaikanPersen: 6.69 },
  { provinsi: 'Kalimantan Tengah', ump2026: 3686138, ump2027: 3949697, kenaikanPersen: 7.15 },
  { provinsi: 'Gorontalo', ump2026: 3405144, ump2027: 3748000, kenaikanPersen: 10.07 },
  { provinsi: 'Jambi', ump2026: 3471497, ump2027: 3711516, kenaikanPersen: 6.91 },
  { provinsi: 'Maluku Utara', ump2026: 3510240, ump2027: 3650650, kenaikanPersen: 4.00 },
  { provinsi: 'Maluku', ump2026: 3334490, ump2027: 3584844, kenaikanPersen: 7.51 },
  { provinsi: 'Sulawesi Tenggara', ump2026: 3306496, ump2027: 3568198, kenaikanPersen: 7.91 },
  { provinsi: 'Sulawesi Barat', ump2026: 3315934, ump2027: 3502290, kenaikanPersen: 5.62 },
  { provinsi: 'Sulawesi Tengah', ump2026: 3179565, ump2027: 3452372, kenaikanPersen: 8.58 },
  { provinsi: 'Sumatera Utara', ump2026: 3228949, ump2027: 3410000, kenaikanPersen: 5.61 },
  { provinsi: 'Sumatera Barat', ump2026: 3182955, ump2027: 3383258, kenaikanPersen: 6.29 },
  { provinsi: 'Banten', ump2026: 3100881, ump2027: 3372828, kenaikanPersen: 8.77 },
  { provinsi: 'Kalimantan Barat', ump2026: 3054552, ump2027: 3316862, kenaikanPersen: 8.59 },
  { provinsi: 'Lampung', ump2026: 3047734, ump2027: 3285152, kenaikanPersen: 7.79 },
  { provinsi: 'Bengkulu', ump2026: 2827250, ump2027: 3059085, kenaikanPersen: 8.20 },
  { provinsi: 'Jawa Barat', ump2026: 2317601, ump2027: 3000000, kenaikanPersen: 29.44 },
  { provinsi: 'Nusa Tenggara Barat', ump2026: 2673861, ump2027: 2921059, kenaikanPersen: 9.24 },
  { provinsi: 'Jawa Timur', ump2026: 2446880, ump2027: 2730000, kenaikanPersen: 11.57 },
  { provinsi: 'DI Yogyakarta', ump2026: 2417495, ump2027: 2725000, kenaikanPersen: 12.72 },
  { provinsi: 'Jawa Tengah', ump2026: 2327386, ump2027: 2655454, kenaikanPersen: 14.10 },
  { provinsi: 'Nusa Tenggara Timur', ump2026: 2455898, ump2027: 2602441, kenaikanPersen: 5.97 },
];
// UMK 2027 kota/kabupaten industri utama; bila UMK lebih tinggi dari
// UMP provinsi, UMK yang berlaku untuk pekerja di daerah itu.
export const UMK_2027 = [
  { daerah: 'Kota Bekasi', umk2027: 6480058 },
  { daerah: 'Kab. Bekasi', umk2027: 6427656 },
  { daerah: 'Kab. Karawang', umk2027: 6296284 },
  { daerah: 'Kota Cilegon', umk2027: 5926224 },
  { daerah: 'Kota Depok', umk2027: 5924988 },
  { daerah: 'Kota Bogor', umk2027: 5822374 },
  { daerah: 'Kota Batam', umk2027: 5816625 },
  { daerah: 'Kota Tangerang', umk2027: 5750389 },
  { daerah: 'Kota Surabaya', umk2027: 5659012 },
  { daerah: 'Kab. Tangerang', umk2027: 5580783 },
  { daerah: 'Kab. Gresik', umk2027: 5559079 },
  { daerah: 'Kota Tangerang Selatan', umk2027: 5556970 },
  { daerah: 'Kab. Sidoarjo', umk2027: 5554949 },
  { daerah: 'Kab. Mojokerto', umk2027: 5544950 },
  { daerah: 'Kab. Bogor', umk2027: 5514215 },
  { daerah: 'Kab. Pasuruan', umk2027: 5507242 },
  { daerah: 'Kab. Purwakarta', umk2027: 5425150 },
  { daerah: 'Kota Semarang', umk2027: 4011616 },
];
export function cekUpahMinimum(provinsi, upahSebulan) {
  const row = UMP_2027.find((r) => r.provinsi === provinsi);
  if (!row) throw new Error(`Provinsi tidak dikenal: ${provinsi}`);
  const upah = Math.max(0, Number(upahSebulan) || 0);
  const terkonfirmasi = row.ump2027 != null;
  // Unconfirmed provinces: compare against 2026 only as a provisional
  // reference, never presented as the 2027 figure.
  const basis = terkonfirmasi ? row.ump2027 : row.ump2026;
  return {
    ...row, terkonfirmasi, basis, upah,
    memenuhi: upah >= basis,
    selisih: upah - basis,
    persenDariBasis: basis > 0 ? (upah / basis) * 100 : 0,
  };
}
