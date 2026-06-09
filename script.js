function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Aplikasi Input Nilai');
}

function hitungDanSimpan(nama, tugas, ujian) {
  // Hitung Nilai Akhir (contoh: 40% tugas + 60% ujian)
  var nilaiAkhir = (0.4 * tugas) + (0.6 * ujian);
  
  var sheet = SpreadsheetApp.getActiveSpreadsheet("1H78RiQr8fVse1qwZyMzd2YXPqyj_ZD5Z0tCiaV0tQuk").getSheetByName("Data_Nilai");
  var date = new Date();
  
  // Tambahkan data ke baris baru
  sheet.appendRow([date, nama, tugas, ujian, nilaiAkhir]);
  
  return "Data berhasil disimpan! Nilai Akhir: " + nilaiAkhir.toFixed(2);
}
