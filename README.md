# 👕 Kalbis Apparel Studio - Custom & Ready Merch E-Commerce Platform

Aplikasi web interaktif penjualan pakaian dan kaos distro premium yang dirancang dengan standar profesional programmer, berbasis riset pasar (*e-commerce psychology*), animasi interaktif 60 FPS, serta perhitungan proses bisnis (*financial modeling & merchant profit margin*).

---

## 🚀 Akses & URL Aplikasi
Aplikasi telah terpasang dan berjalan langsung di server lokal XAMPP Apache Anda:
- **URL Browser:** [http://localhost/kalbis/](http://localhost/kalbis/)
- **Alternatif:** [http://localhost/kalbis/index.html](http://localhost/kalbis/index.html) atau [http://localhost/kalbis/index.php](http://localhost/kalbis/index.php)
- **Path Direktori:** `C:\xampp\htdocs\kalbis`

---

## 🌟 Fitur Utama

### 1. Studio Simulasi Mockup 2D Real-Time (60 FPS Canvas)
- **Visual Realistis:** Menggunakan vector canvas shading berlapis (*multi-layer ambient occlusion & fold creases*) sehingga tekstur bayangan kain tetap realistis di semua warna kaos.
- **Pilihan Warna Kain Dinamis:** Obsidian Black, Pure White, Navy Blue, Forest Sage, Burgundy Maroon, dan Warm Khaki.
- **Multi-View:** Beralih antara **Tampak Depan** (*Front View*) dan **Tampak Belakang** (*Back View*).
- **Manipulasi Interaktif:**
  - *Drag-and-Drop*: Geser posisi gambar dan teks langsung di atas kanvas kaos.
  - *Scale Slider*: Perbesar/perkecil ukuran desain (20% s/d 140%).
  - *Rotation Slider*: Putar sudut desain (-180° s/d +180°).
  - *Quick Actions*: Tombol *Center Graphic* (ratakan tengah), *Flip Horizontal*, dan *Toggle Bounding Box Area Cetak A3*.
- **Kustomisasi Teks:** Tambahkan tulisan/slogan dengan opsi font beragam (*Modern Sans*, *Space Grotesk*, *Terminal Monospace*, *Bold Athletic*, *Vintage Serif*) dan *Color Picker*.
- **Simulasi Efek Sablon:** Digital Transfer Film (DTF 8-warna), Polyflex/Plastisol, dan Vintage Soft Fabric Bleed.
- **Ekspor HD Mockup:** Unduh hasil simulasi kaos dalam format PNG berkualitas tinggi dengan 1 kali klik.

### 2. Dual Desain: Desain Jadi vs Desain Sendiri
- **Desain Jadi (Katalog Eksklusif):** 6 karya seni vektor siap pakai (*Tokyo Cyberpunk 2088*, *Kalbis Academic Heritage*, *Disruption Typography*, *Thunder Motor Garage*, *Coffee & Algorithms*, *Wanderlust Explorer*). Bebas biaya desain (**Rp 0**).
- **Unggah Desain Sendiri:** Dukungan upload file PNG transparan, JPG, SVG, dan WebP hingga 15MB dengan preview instan. Normalnya dikenakan biaya **Rp 10.000**, namun menjadi **GRATIS** bila membeli $\ge 2$ pcs.

### 3. Kalkulator Bisnis & Promo Otomatis
Mengimplementasikan aturan bisnis yang diminta secara presisi:
- **Kondisi Promo:** Pembelian $\ge$ 2 pcs.
  1. **Diskon 2%:** Dihitung dari harga total pembelian kaos (`Gross Apparel Total * 0.02`).
  2. **GRATIS Desain Sendiri:** Biaya desain yang normalnya **Rp 10.000** dicoret menjadi **Rp 0 (Hemat Rp 10.000)**.
- **Audio & Visual Celebration:**
  - Efek suara sintetis harmonik nada gembira (*Web Audio API - zero dependency*).
  - Hujan konfeti (*Canvas Confetti*).
  - Animasi *pulsing glow* dan *progress bar* cerdas yang mendorong konsumen membeli minimal 2 pcs (*AOV Nudge*).
- **Rincian Tagihan Transparan:** Subtotal kaos, Biaya desain, Diskon promo 2%, Total penghematan, dan Total pembayaran akhir.

### 4. Analisis Riset Pasar & Margin Merchant
Dashboard khusus untuk pemilik usaha / pengambil keputusan bisnis:
- **Price Anchoring Psychology:** Menjelaskan mengapa biaya dasar desain Rp 10.000 menjadi pendorong konversi pembelian 2 pcs.
- **Efisiensi Produksi Gang-Sheet DTF:** Penjelasan teknis bagaimana mencetak 2 pcs dalam roll 58cm memangkas biaya operasional tetap (*fixed cost*).
- **Tabel Komparasi Finansial:**
  - 1 pcs: Omset Rp 75.000, HPP Rp 49.500 $\rightarrow$ Laba **Rp 25.500** (Margin 34%).
  - 2 pcs (Promo Aktif): Omset Rp 127.400, HPP Rp 99.000 $\rightarrow$ Laba **Rp 28.400** (Laba nominal naik + volume inventory berputar lebih cepat).

### 5. Keranjang, WhatsApp Checkout & Generator Invoice Resmi
- **Slide-over Cart:** Menampung pesanan lengkap dengan thumbnail mockup yang sudah dibuat.
- **WhatsApp Direct Order:** Mengirim format pesan pesanan yang terstruktur rapi ke nomor WhatsApp admin/distro.
- **Invoice PDF/Print Ready:** Format invoice resmi berstandar faktur toko apparel lengkap dengan rincian diskon promo dan nomor faktur unik.

---

## 📂 Struktur File Proyek

```
c:\xampp\htdocs\kalbis\
├── index.html          # Halaman utama aplikasi (SPA responsif)
├── index.php           # Entry point PHP (kompatibel Apache XAMPP)
├── css/
│   └── app.css         # Styling custom, glassmorphism, animasi glow & slider
├── js/
│   ├── catalog.js      # Data produk kaos & aset vektor desain SVG
│   ├── simulator.js    # Canvas 2D engine (render t-shirt, drag, scale, rotate, export)
│   ├── calculator.js   # Logika kalkulator promo, diskon 2%, audio FX, margin laba
│   └── app.js          # Controller interaksi UI, keranjang belanja, invoice & WhatsApp
└── README.md           # Dokumentasi lengkap proyek
```

---

*Dikembangkan secara profesional dengan standar UI/UX modern, performa 60 FPS, dan integrasi proses bisnis yang komprehensif.*

