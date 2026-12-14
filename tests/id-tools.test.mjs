import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TABEL_TER, tarifTer, tarifTerStatus, pajakPasal17, gajiBersih,
  terbilang, parseNominalId, formatRupiah, formatTanggalId,
  buatSurat, suratWhatsApp, cekNoticeResign,
} from '../src/lib/id-tools.js';

test('TER tables: layer counts and monotonic bounds/rates', () => {
  assert.deepEqual(
    [TABEL_TER.A.length, TABEL_TER.B.length, TABEL_TER.C.length], [44, 40, 41]);
  for (const tabel of Object.values(TABEL_TER)) {
    assert.equal(tabel[0][1], 0);
    assert.equal(tabel.at(-1)[1], 34);
    for (let i = 1; i < tabel.length; i++) {
      assert.ok(tabel[i][0] > tabel[i - 1][0], 'bounds increase');
      assert.ok(tabel[i][1] > tabel[i - 1][1], 'rates increase');
    }
  }
});

test('TER spec anchors (PP 58/2023 annex)', () => {
  // Rp6jt / 8jt / 10jt / 15jt / 25jt / 50jt gross -> A / B / C
  assert.deepEqual([tarifTer('A', 6_000_000), tarifTer('B', 6_000_000), tarifTer('C', 6_000_000)], [0.75, 0, 0]);
  assert.equal(tarifTer('A', 8_000_000), 1.5);
  assert.equal(tarifTer('A', 10_000_000), 2);
  assert.deepEqual([tarifTer('A', 15_000_000), tarifTer('B', 15_000_000), tarifTer('C', 15_000_000)], [6, 6, 5]);
  assert.deepEqual([tarifTer('A', 25_000_000), tarifTer('B', 25_000_000), tarifTer('C', 25_000_000)], [10, 9, 9]);
  assert.deepEqual([tarifTer('A', 50_000_000), tarifTer('B', 50_000_000), tarifTer('C', 50_000_000)], [18, 18, 17]);
  // 0% boundaries +/- 1 rupiah
  assert.equal(tarifTer('A', 5_400_000), 0);
  assert.equal(tarifTer('A', 5_400_001), 0.25);
  assert.equal(tarifTer('B', 6_200_000), 0);
  assert.equal(tarifTer('B', 6_200_001), 0.25);
  assert.equal(tarifTer('C', 6_600_000), 0);
  assert.equal(tarifTer('C', 6_600_001), 0.25);
  assert.equal(tarifTerStatus('K/3', 6_600_000), 0);
  assert.equal(tarifTerStatus('TK/0', 2_000_000_000), 34);
  assert.throws(() => tarifTer('D', 1_000_000));
  assert.throws(() => tarifTerStatus('XX/9', 1_000_000));
});

test('gaji bersih spec example 1: Rp8jt TK/0 JKK class I', () => {
  const r = gajiBersih({ gajiPokok: 8_000_000, status: 'TK/0' });
  assert.equal(r.brutoTer, 8_363_200);
  assert.equal(r.tarifTer, 1.5);
  assert.equal(r.pph21, 125_448);
  assert.equal(r.bpjsKaryawan, 320_000);
  assert.equal(r.gajiBersih, 7_554_552);
  // December reconciliation
  assert.equal(r.desember.brutoSetahun, 100_358_400);
  assert.equal(r.desember.biayaJabatan, 5_017_920);
  assert.equal(r.desember.iuranPensiunSetahun, 2_880_000);
  assert.equal(r.desember.pkp, 38_460_000);
  assert.equal(r.desember.pphSetahun, 1_923_000);
  assert.equal(r.desember.pphDesember, 543_072);
});

test('gaji bersih spec example 2: Rp10jt jumps to TER 2,5%', () => {
  const r = gajiBersih({ gajiPokok: 10_000_000, status: 'TK/0' });
  assert.equal(r.brutoTer, 10_454_000);
  assert.equal(r.tarifTer, 2.5);
  assert.equal(r.pph21, 261_350);
  assert.equal(r.bpjsKaryawan, 400_000);
  assert.equal(r.gajiBersih, 9_338_650);
});

test('gaji bersih spec example 3: Rp5jt pays no PPh 21, BPJS 4%', () => {
  const r = gajiBersih({ gajiPokok: 5_000_000, status: 'TK/0' });
  assert.equal(r.brutoTer, 5_227_000);
  assert.equal(r.pph21, 0);
  assert.equal(r.bpjsKaryawan, 200_000);
  assert.equal(r.gajiBersih, 4_800_000);
});

test('BPJS caps: Kesehatan Rp12jt, JP cap; non-fixed allowance excluded from BPJS base', () => {
  const r = gajiBersih({
    gajiPokok: 20_000_000, tunjanganTidakTetap: 2_000_000, status: 'K/3',
  });
  assert.equal(r.upahBpjs, 20_000_000);
  assert.equal(r.kesehatanKaryawan, 120_000); // 1% x 12jt cap
  assert.equal(r.jhtKaryawan, 400_000); // 2% uncapped
  assert.equal(r.jpKaryawan, 110_863); // 1% x 11.086.300 cap
  assert.equal(r.kategori, 'C');
  assert.throws(() => gajiBersih({ gajiPokok: -1 }));
  assert.throws(() => gajiBersih({ gajiPokok: 1, kelasJkk: 6 }));
});

test('Pasal 17 brackets', () => {
  assert.equal(pajakPasal17(0), 0);
  assert.equal(pajakPasal17(60_000_000), 3_000_000);
  assert.equal(pajakPasal17(250_000_000), 3_000_000 + 28_500_000);
  assert.equal(pajakPasal17(500_000_000), 31_500_000 + 62_500_000);
});

test('terbilang spec vectors', () => {
  assert.equal(terbilang(100_000), 'seratus ribu rupiah');
  assert.equal(terbilang(1_001_000), 'satu juta seribu rupiah');
  assert.equal(terbilang(1_250_500), 'satu juta dua ratus lima puluh ribu lima ratus rupiah');
  assert.equal(terbilang('900.500,50'), 'sembilan ratus ribu lima ratus rupiah lima puluh sen');
  assert.equal(terbilang(0), 'nol rupiah');
  assert.equal(terbilang(11_000), 'sebelas ribu rupiah');
  assert.equal(terbilang(10), 'sepuluh rupiah');
  assert.equal(terbilang(115), 'seratus lima belas rupiah');
  assert.equal(terbilang(1_000_000_000), 'satu miliar rupiah');
  assert.equal(terbilang('Rp7.554.552'), 'tujuh juta lima ratus lima puluh empat ribu lima ratus lima puluh dua rupiah');
  assert.equal(terbilang(100_000, { kapital: 'awal' }), 'Seratus ribu rupiah');
  assert.equal(terbilang(100_000, { kapital: 'tiap-kata', kwitansi: true }), '# Seratus Ribu Rupiah #');
  assert.equal(terbilang(100_000, { rupiah: false }), 'seratus ribu');
  assert.deepEqual(parseNominalId('1.250.500,5'), { bulat: 1_250_500, sen: 50 });
  assert.throws(() => terbilang('abc'));
  assert.throws(() => terbilang(-5));
  assert.throws(() => terbilang(1_000_000_000_000_000));
});

test('formatting helpers', () => {
  assert.equal(formatRupiah(7_554_552), 'Rp7.554.552');
  assert.equal(formatRupiah(-125_448), '-Rp125.448');
  assert.equal(formatTanggalId('2026-12-14'), '14 Desember 2026');
  assert.equal(formatTanggalId(''), '');
});

test('surat generators: placeholders, types, notice check', () => {
  const lamaran = buatSurat({ jenis: 'lamaran', posisi: 'Staff Administrasi', lampiran: ['CV', 'Fotokopi KTP'] });
  assert.match(lamaran, /\[Nama lengkap\]/);
  assert.match(lamaran, /Staff Administrasi/);
  assert.match(lamaran, /1\. CV/);
  const fg = buatSurat({ jenis: 'lamaran', gaya: 'singkat', freshGraduate: true, pendidikan: 'S1 Akuntansi' });
  assert.match(fg, /lulusan S1 Akuntansi/);
  const resign = buatSurat({ jenis: 'resign', nama: 'Budi', tanggalTerakhir: '31 Januari 2027' });
  assert.match(resign, /pengunduran diri/);
  assert.match(resign, /31 Januari 2027/);
  const izin = buatSurat({ jenis: 'izin', gaya: 'singkat', tanggalIzin: '15 Desember 2026', keperluan: 'sakit' });
  assert.match(izin, /izin tidak masuk kerja/);
  assert.throws(() => buatSurat({ jenis: 'lainnya' }));
  assert.match(suratWhatsApp({ jenis: 'resign', nama: 'Budi' }), /pengunduran diri/);
  assert.deepEqual(cekNoticeResign('2026-12-14', '2027-01-13'), { hari: 30, cukup30: true });
  assert.deepEqual(cekNoticeResign('2026-12-14', '2026-12-31'), { hari: 17, cukup30: false });
  assert.deepEqual(cekNoticeResign('', ''), { hari: null, cukup30: null });
});
