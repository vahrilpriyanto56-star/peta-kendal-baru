// Data tenaga & fasilitas kesehatan per kecamatan, Kabupaten Kendal 2025 (dari data_gabungan.xlsx)
// Kelas & warna mengikuti simbologi Graduated di QGIS.
const DATA = [{"Kecamatan": "Plantungan", "Perawat": 15, "Bidan": 21, "Tenaga_Kefarmasian": 3, "Tenaga_Gizi": 1, "Dokter": 3, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 55}, {"Kecamatan": "Sukorejo", "Perawat": 32, "Bidan": 40, "Tenaga_Kefarmasian": 5, "Tenaga_Gizi": 2, "Dokter": 17, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 95}, {"Kecamatan": "Pageruyung", "Perawat": 17, "Bidan": 21, "Tenaga_Kefarmasian": 3, "Tenaga_Gizi": 1, "Dokter": 3, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 68}, {"Kecamatan": "Patean", "Perawat": 47, "Bidan": 37, "Tenaga_Kefarmasian": 8, "Tenaga_Gizi": 4, "Dokter": 20, "Jumlah_RumahSakit": 1, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 89}, {"Kecamatan": "Singorojo", "Perawat": 18, "Bidan": 36, "Tenaga_Kefarmasian": 4, "Tenaga_Gizi": 1, "Dokter": 7, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 78}, {"Kecamatan": "Limbangan", "Perawat": 24, "Bidan": 32, "Tenaga_Kefarmasian": 3, "Tenaga_Gizi": 3, "Dokter": 12, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 77}, {"Kecamatan": "Boja", "Perawat": 138, "Bidan": 83, "Tenaga_Kefarmasian": 36, "Tenaga_Gizi": 7, "Dokter": 56, "Jumlah_RumahSakit": 2, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 114}, {"Kecamatan": "Kaliwungu", "Perawat": 18, "Bidan": 30, "Tenaga_Kefarmasian": 5, "Tenaga_Gizi": 2, "Dokter": 6, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 87}, {"Kecamatan": "Kaliwungu Selatan", "Perawat": 101, "Bidan": 36, "Tenaga_Kefarmasian": 18, "Tenaga_Gizi": 4, "Dokter": 46, "Jumlah_RumahSakit": 1, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 68}, {"Kecamatan": "Brangsong", "Perawat": 45, "Bidan": 35, "Tenaga_Kefarmasian": 7, "Tenaga_Gizi": 2, "Dokter": 12, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 63}, {"Kecamatan": "Pegandon", "Perawat": 33, "Bidan": 34, "Tenaga_Kefarmasian": 2, "Tenaga_Gizi": 2, "Dokter": 6, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 52}, {"Kecamatan": "Ngampel", "Perawat": 11, "Bidan": 27, "Tenaga_Kefarmasian": 4, "Tenaga_Gizi": 1, "Dokter": 5, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 51}, {"Kecamatan": "Gemuh", "Perawat": 122, "Bidan": 67, "Tenaga_Kefarmasian": 24, "Tenaga_Gizi": 5, "Dokter": 56, "Jumlah_RumahSakit": 2, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 67}, {"Kecamatan": "Ringinarum", "Perawat": 13, "Bidan": 15, "Tenaga_Kefarmasian": 3, "Tenaga_Gizi": 2, "Dokter": 7, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 51}, {"Kecamatan": "Weleri", "Perawat": 275, "Bidan": 71, "Tenaga_Kefarmasian": 40, "Tenaga_Gizi": 7, "Dokter": 93, "Jumlah_RumahSakit": 1, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 60}, {"Kecamatan": "Rowosari", "Perawat": 32, "Bidan": 38, "Tenaga_Kefarmasian": 6, "Tenaga_Gizi": 3, "Dokter": 19, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 80}, {"Kecamatan": "Kangkung", "Perawat": 12, "Bidan": 30, "Tenaga_Kefarmasian": 4, "Tenaga_Gizi": 2, "Dokter": 6, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 51}, {"Kecamatan": "Cepiring", "Perawat": 25, "Bidan": 31, "Tenaga_Kefarmasian": 2, "Tenaga_Gizi": 3, "Dokter": 4, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 1, "Jumlah_Posyandu": 62}, {"Kecamatan": "Patebon", "Perawat": 20, "Bidan": 39, "Tenaga_Kefarmasian": 3, "Tenaga_Gizi": 2, "Dokter": 7, "Jumlah_RumahSakit": 0, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 79}, {"Kecamatan": "Kendal", "Perawat": 208, "Bidan": 85, "Tenaga_Kefarmasian": 50, "Tenaga_Gizi": 31, "Dokter": 96, "Jumlah_RumahSakit": 1, "Jumlah_Puskesmas": 2, "Jumlah_Posyandu": 107}];
const LAYERS = {
 "perawat": {
  "label": "Perawat",
  "attr": "Perawat",
  "ranges": [
   {
    "lo": 11.0,
    "hi": 99.0,
    "label": "11 - 99 (Rendah)",
    "color": "#edf8fb"
   },
   {
    "lo": 99.0,
    "hi": 187.0,
    "label": "99 - 187 (Sedang)",
    "color": "#8c96c6"
   },
   {
    "lo": 187.0,
    "hi": 275.0,
    "label": "187 - 275 (Tinggi)",
    "color": "#810f7c"
   }
  ]
 },
 "bidan": {
  "label": "Bidan",
  "attr": "Bidan",
  "ranges": [
   {
    "lo": 15.0,
    "hi": 38.33333333333333,
    "label": "15 - 38 (Rendah)",
    "color": "#fef0d9"
   },
   {
    "lo": 38.33333333333333,
    "hi": 61.66666666666666,
    "label": "38 - 62 (Sedang)",
    "color": "#fc8d59"
   },
   {
    "lo": 61.66666666666666,
    "hi": 85.0,
    "label": "62 - 85 (Tinggi)",
    "color": "#b30000"
   }
  ]
 },
 "farmasi": {
  "label": "Tenaga Farmasi",
  "attr": "Tenaga_Kefarmasian",
  "ranges": [
   {
    "lo": 2.0,
    "hi": 18.0,
    "label": "2 - 18 (Rendah)",
    "color": "#f1eef6"
   },
   {
    "lo": 18.0,
    "hi": 34.0,
    "label": "18 - 34 (Sedang)",
    "color": "#df65b0"
   },
   {
    "lo": 34.0,
    "hi": 50.0,
    "label": "34 - 50 (Tinggi)",
    "color": "#980043"
   }
  ]
 },
 "gizi": {
  "label": "Tenaga Gizi",
  "attr": "Tenaga_Gizi",
  "ranges": [
   {
    "lo": 1.0,
    "hi": 16.0,
    "label": "1 - 16 (Rendah)",
    "color": "#f7fbff"
   },
   {
    "lo": 16.0,
    "hi": 31.0,
    "label": "16 - 31 (Tinggi)",
    "color": "#08306b"
   }
  ]
 },
 "dokter": {
  "label": "Dokter",
  "attr": "Dokter",
  "ranges": [
   {
    "lo": 3.0,
    "hi": 34.0,
    "label": "3 - 34 (Rendah)",
    "color": "#fff5eb"
   },
   {
    "lo": 34.0,
    "hi": 65.0,
    "label": "34 - 65 (Sedang)",
    "color": "#fd9243"
   },
   {
    "lo": 65.0,
    "hi": 96.0,
    "label": "65 - 96 (Tinggi)",
    "color": "#7f2704"
   }
  ]
 },
 "rs": {
  "label": "Rumah Sakit",
  "attr": "Jumlah_RumahSakit",
  "ranges": [
   {
    "lo": 0.0,
    "hi": 0.666666666666667,
    "label": "Tidak Ada RS",
    "color": "#f7fcf5"
   },
   {
    "lo": 0.666666666666667,
    "hi": 1.333333333333333,
    "label": "Hanya Ada 1",
    "color": "#7bc87c"
   },
   {
    "lo": 1.333333333333333,
    "hi": 2.0,
    "label": "Hanya Ada 2",
    "color": "#00441b"
   }
  ]
 },
 "puskesmas": {
  "label": "Puskesmas",
  "attr": "Jumlah_Puskesmas",
  "ranges": [
   {
    "lo": 1.0,
    "hi": 1.5,
    "label": "Hanya Ada 1",
    "color": "#f7fcf5"
   },
   {
    "lo": 1.5,
    "hi": 2.0,
    "label": "Hanya Ada 2",
    "color": "#00441b"
   }
  ]
 },
 "posyandu": {
  "label": "Posyandu",
  "attr": "Jumlah_Posyandu",
  "ranges": [
   {
    "lo": 51.0,
    "hi": 72.0,
    "label": "51 - 72 (Rendah)",
    "color": "#f7fcf5"
   },
   {
    "lo": 72.0,
    "hi": 93.0,
    "label": "72 - 93 (Sedang)",
    "color": "#7bc87c"
   },
   {
    "lo": 93.0,
    "hi": 114.0,
    "label": "93 - 114 (Tinggi)",
    "color": "#00441b"
   }
  ]
 }
};
