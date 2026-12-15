/**
 * =========================================================================
 * KALBIS APPAREL STUDIO - GOOGLE SHEETS REAL-TIME SYNC SCRIPT
 * =========================================================================
 * 
 * CARA PEMASANGAN SANGAT MUDAH (Hanya 1 Menit):
 * 1. Buat Spreadsheet baru di Google Sheets (https://sheets.new).
 * 2. Beri nama spreadsheet, misal: "Data Pesanan Kalbis Apparel Studio".
 * 3. Klik menu: Ekstensi (Extensions) > Apps Script.
 * 4. Hapus semua kode default, lalu salin dan tempel (paste) seluruh kode di bawah ini.
 * 5. Klik tombol "Deploy" (Terapkan) di kanan atas > "Deployment baru" (New deployment).
 * 6. Pilih jenis: "Aplikasi Web" (Web app).
 * 7. Konfigurasi:
 *    - Deskripsi: Webhook Pesanan Kalbis
 *    - Jalankan sebagai: Saya (Email Anda)
 *    - Siapa yang memiliki akses: Siapa saja (Anyone) -> PENTING agar website dapat mengirim data!
 * 8. Klik "Terapkan" (Deploy) dan salin URL Aplikasi Web yang diberikan (akhiran /exec).
 * 9. Tempelkan URL tersebut ke tab "Database & Spreadsheet" di website Kalbis Apparel Studio!
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Inisialisasi Header Otomatis jika Sheet masih kosong
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "No. Invoice",
        "Waktu Transaksi",
        "Nama Konsumen",
        "No. WhatsApp / HP",
        "Email Konsumen",
        "Alamat Lengkap Pengiriman",
        "Total Kuantitas (Pcs)",
        "Subtotal Kaos (Rp)",
        "Diskon Promo 2% (Rp)",
        "Biaya Desain Sendiri (Rp)",
        "Total Penghematan (Rp)",
        "Total Pembayaran (Rp)",
        "Status Promo",
        "Rincian Produk",
        "Catatan Konsumen"
      ]);
      
      // Beri warna header agar profesional
      var headerRange = sheet.getRange(1, 1, 1, 15);
      headerRange.setBackground("#1e293b");
      headerRange.setFontColor("#ffffff");
      headerRange.setFontWeight("bold");
      sheet.setFrozenRows(1);
    }
    
    // Parsing JSON dari website
    var data = JSON.parse(e.postData.contents);
    
    // Tambahkan baris pesanan baru
    sheet.appendRow([
      data.invoice_no || ("INV-" + new Date().getTime()),
      data.timestamp || new Date().toLocaleString("id-ID"),
      data.customer_name || "-",
      "'" + (data.customer_phone || "-"), // Beri petik agar awalan 08 tidak terhapus
      data.customer_email || "-",
      data.customer_address || "-",
      data.total_quantity || 1,
      data.gross_subtotal || 0,
      data.discount_amount || 0,
      data.design_fee || 0,
      data.total_savings || 0,
      data.net_total || 0,
      data.promo_status || "Normal",
      data.order_summary || "-",
      data.notes || "-"
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      "status": "success",
      "message": "Data konsumen dan pesanan berhasil masuk ke Google Spreadsheet!"
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      "status": "error",
      "message": error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Webhook Kalbis Apparel Studio Aktif & Siap Menerima Pesanan!")
    .setMimeType(ContentService.MimeType.TEXT);
}
