export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
}

export const newsData: NewsItem[] = [
  {
    id: "peluncuran-sabuya",
    title: "Peluncuran Produk Baru: Sabun Lidah Buaya Sabuya",
    date: "20 Februari 2026",
    category: "Produk Baru",
    author: "Tim Disantara",
    excerpt: "Kami dengan bangga memperkenalkan produk terbaru kami, Sabuya - sabun lidah buaya yang diformulasikan khusus untuk mengatasi gangguan kulit dengan bahan alami.",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwc29hcCUyMGhhbmRtYWRlfGVufDF8fHx8MTc0MDU3NzQ1MHww&ixlib=rb-4.1.0&q=80&w=1080",
    content: `
      <p>Disantara dengan bangga mempersembahkan inovasi terbaru dalam rangkaian produk perawatan kulit alami kami: <strong>Sabuya</strong> - sabun lidah buaya yang diformulasikan khusus untuk mengatasi berbagai gangguan kulit.</p>

      <h3>Keunggulan Sabuya</h3>
      <p>Sabuya dibuat dengan 100% bahan alami pilihan yang dipanen langsung dari kebun organik di sekitar Desa Wates, Undaan, Kudus. Lidah buaya yang kami gunakan ditanam tanpa pestisida dan dipanen pada saat kandungan gel-nya paling optimal.</p>

      <p>Produk ini diformulasikan khusus untuk:</p>
      <ul>
        <li>Menenangkan kulit yang iritasi dan kemerahan</li>
        <li>Melembabkan kulit kering secara alami</li>
        <li>Membantu proses regenerasi sel kulit</li>
        <li>Mengatasi jerawat dan bekas luka ringan</li>
        <li>Cocok untuk semua jenis kulit, termasuk kulit sensitif</li>
      </ul>

      <h3>Proses Pembuatan Tradisional</h3>
      <p>Setiap batang sabun Sabuya dibuat dengan metode cold process oleh pengrajin terampil kami. Proses ini memakan waktu 4-6 minggu untuk memastikan kualitas terbaik dan mempertahankan nutrisi alami dari lidah buaya.</p>

      <p>Ibu Siti, salah satu pengrajin sabun kami, berkata: "Kami membuat sabun ini seperti merawat anak sendiri. Setiap tahap dikerjakan dengan penuh kesabaran dan perhatian agar hasilnya sempurna untuk pelanggan."</p>

      <h3>Harga dan Ketersediaan</h3>
      <p>Sabuya kini tersedia dengan harga Rp 35.000 per batang (100 gram). Dapatkan produk ini melalui halaman produk kami atau hubungi layanan informasi untuk pemesanan dalam jumlah besar.</p>

      <p>Sebagai promosi peluncuran, pelanggan yang membeli 3 batang atau lebih akan mendapatkan diskon 10% dan free pouch cantik untuk penyimpanan sabun.</p>
    `
  },
  {
    id: "kerjasama-pengrajin",
    title: "Kerjasama dengan 500+ Pengrajin Lokal",
    date: "15 Februari 2026",
    category: "Komunitas",
    author: "Tim Disantara",
    excerpt: "Disantara kini bermitra dengan lebih dari 500 pengrajin dan petani lokal di Desa Wates, Undaan, Kudus untuk mendukung ekonomi lokal.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwZmFybWVyJTIwd29ya2luZ3xlbnwxfHx8fDE3NDA1Nzc0NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    content: `
      <p>Dalam pencapaian yang membanggakan, Disantara kini telah bermitra dengan lebih dari 500 pengrajin dan petani lokal di Desa Wates, Kecamatan Undaan, Kabupaten Kudus, Jawa Tengah. Pencapaian ini menandai komitmen kami dalam memberdayakan ekonomi lokal dan melestarikan kearifan tradisional Indonesia.</p>

      <h3>Dampak untuk Komunitas</h3>
      <p>Kerjasama ini tidak hanya menciptakan lapangan kerja bagi masyarakat lokal, tetapi juga membantu melestarikan keahlian tradisional yang telah diwariskan turun-temurun. Pak Karno, petani jahe berusia 58 tahun, berbagi ceritanya:</p>

      <blockquote>"Sejak bermitra dengan Disantara, kehidupan keluarga saya berubah. Anak saya yang tadinya merantau ke kota kini bisa pulang dan bekerja di kebun bersama saya. Harga jual jahe kami juga lebih stabil."</blockquote>

      <h3>Program Pemberdayaan</h3>
      <p>Disantara tidak hanya membeli bahan baku dari petani lokal, tetapi juga memberikan:</p>
      <ul>
        <li>Pelatihan teknik pertanian organik berkelanjutan</li>
        <li>Bantuan modal untuk pengembangan kebun</li>
        <li>Jaminan harga beli yang adil dan stabil</li>
        <li>Workshop rutin tentang quality control</li>
        <li>Asuransi kesehatan untuk mitra utama</li>
      </ul>

      <h3>Jenis Bahan yang Dipasok</h3>
      <p>Para mitra kami menyuplai berbagai bahan herbal berkualitas tinggi:</p>
      <ul>
        <li><strong>Lidah Buaya</strong> - 150 petani</li>
        <li><strong>Temulawak</strong> - 120 petani</li>
        <li><strong>Jahe</strong> - 100 petani</li>
        <li><strong>Lengkuas & Sereh</strong> - 80 petani</li>
        <li><strong>Kunyit & Kencur</strong> - 50 petani</li>
      </ul>

      <h3>Rencana ke Depan</h3>
      <p>Kami menargetkan untuk meningkatkan jumlah mitra menjadi 1000 pengrajin dan petani pada akhir tahun 2026. Kami juga berencana untuk memperluas area kerjasama ke desa-desa sekitar untuk memberikan dampak yang lebih luas.</p>

      <p>"Setiap produk Disantara yang Anda beli adalah investasi langsung untuk kesejahteraan ratusan keluarga di Kudus," kata Ibu Ani, koordinator mitra petani kami.</p>
    `
  },
  {
    id: "workshop-herbal",
    title: "Workshop Herbal Gratis untuk Komunitas",
    date: "10 Februari 2026",
    category: "Event",
    author: "Tim Disantara",
    excerpt: "Bergabunglah dengan workshop gratis kami tentang manfaat herbal alami dan cara menggunakannya dalam kehidupan sehari-hari.",
    image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwd29ya3Nob3AlMjBjb21tdW5pdHl8ZW58MXx8fHwxNzQwNTc3NDUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    content: `
      <p>Disantara mengadakan workshop gratis untuk masyarakat umum yang ingin mempelajari lebih dalam tentang manfaat tanaman herbal dan cara mengolahnya menjadi produk perawatan sehari-hari.</p>

      <h3>Detail Workshop</h3>
      <p><strong>Tanggal:</strong> Sabtu, 1 Maret 2026<br>
      <strong>Waktu:</strong> 09.00 - 15.00 WIB<br>
      <strong>Lokasi:</strong> Balai Desa Wates, Undaan, Kudus<br>
      <strong>Kapasitas:</strong> 50 peserta (First come, first served)</p>

      <h3>Materi Workshop</h3>
      <p>Workshop ini akan dibagi menjadi beberapa sesi menarik:</p>

      <h4>Sesi 1: Pengenalan Tanaman Herbal (09.00 - 10.30)</h4>
      <ul>
        <li>Jenis-jenis tanaman herbal yang mudah ditanam di Indonesia</li>
        <li>Manfaat kesehatan dari setiap tanaman</li>
        <li>Tips menanam dan merawat tanaman herbal di rumah</li>
      </ul>

      <h4>Sesi 2: Praktik Membuat Sabun Herbal (11.00 - 12.30)</h4>
      <ul>
        <li>Teknik dasar pembuatan sabun cold process</li>
        <li>Cara mengekstrak nutrisi dari tanaman herbal</li>
        <li>Hands-on: Setiap peserta membuat sabun sendiri untuk dibawa pulang</li>
      </ul>

      <h4>ISHOMA (12.30 - 13.30)</h4>
      <p>Makan siang akan disediakan dengan menu lokal khas Kudus</p>

      <h4>Sesi 3: Membuat Sirup dan Teh Herbal (13.30 - 15.00)</h4>
      <ul>
        <li>Teknik pengolahan rimpang menjadi sirup sehat</li>
        <li>Cara membuat teh celup herbal sendiri</li>
        <li>Tips penyimpanan dan masa simpan produk</li>
      </ul>

      <h3>Pembicara</h3>
      <p>Workshop ini akan dipandu oleh:</p>
      <ul>
        <li><strong>Ibu Dr. Ratna Wijaya</strong> - Ahli herbal dan etnobotani</li>
        <li><strong>Pak Bambang Sutrisno</strong> - Master crafter sabun dengan 20 tahun pengalaman</li>
        <li><strong>Ibu Siti Nurhaliza</strong> - Pengrajin senior Disantara</li>
      </ul>

      <h3>Bonus untuk Peserta</h3>
      <p>Setiap peserta akan mendapatkan:</p>
      <ul>
        <li>E-book "Panduan Lengkap Herbal Indonesia"</li>
        <li>Starter kit tanaman herbal (bibit + pot)</li>
        <li>Produk sabun hasil karya sendiri</li>
        <li>Voucher diskon 20% untuk produk Disantara</li>
        <li>Sertifikat keikutsertaan</li>
      </ul>

      <h3>Cara Pendaftaran</h3>
      <p>Untuk mendaftar, silakan hubungi kami melalui:</p>
      <ul>
        <li>WhatsApp: 0812-3456-7890</li>
        <li>Email: workshop@disantara.id</li>
        <li>Datang langsung ke kantor Disantara di Desa Wates</li>
      </ul>

      <p><strong>Catatan:</strong> Pendaftaran dibuka hingga 25 Februari 2026 atau sampai kuota penuh. Peserta wajib membawa apron/celemek dan alat tulis.</p>

      <p>Jangan lewatkan kesempatan belajar langsung dari para ahli! Daftarkan diri Anda sekarang juga!</p>
    `
  },
  {
    id: "sertifikasi-halal",
    title: "Disantara Raih Sertifikasi Halal MUI",
    date: "5 Februari 2026",
    category: "Pencapaian",
    author: "Tim Disantara",
    excerpt: "Alhamdulillah, seluruh produk Disantara kini telah tersertifikasi halal oleh MUI, memperkuat komitmen kami terhadap kualitas dan kepercayaan konsumen.",
    image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJ0aWZpY2F0ZSUyMGhhbGFsfGVufDF8fHx8MTc0MDU3NzQ1MHww&ixlib=rb-4.1.0&q=80&w=1080",
    content: `
      <p>Alhamdulillah, Disantara dengan bangga mengumumkan bahwa seluruh rangkaian produk kami telah mendapatkan sertifikasi halal dari Majelis Ulama Indonesia (MUI). Pencapaian ini merupakan wujud komitmen kami untuk memberikan produk terbaik yang sesuai dengan nilai-nilai konsumen Muslim Indonesia.</p>

      <h3>Proses Sertifikasi</h3>
      <p>Proses mendapatkan sertifikasi halal memakan waktu 6 bulan dengan tahapan yang ketat:</p>
      <ul>
        <li>Audit bahan baku dari hulu ke hilir</li>
        <li>Inspeksi fasilitas produksi</li>
        <li>Pelatihan tim tentang protokol halal</li>
        <li>Pemisahan area dan peralatan produksi</li>
        <li>Dokumentasi lengkap supply chain</li>
      </ul>

      <h3>Apa Artinya untuk Konsumen?</h3>
      <p>Sertifikasi halal ini memberikan jaminan kepada konsumen bahwa:</p>
      <ul>
        <li>Semua bahan baku 100% halal dan thayyib</li>
        <li>Proses produksi sesuai dengan syariat Islam</li>
        <li>Tidak ada kontaminasi silang dengan bahan non-halal</li>
        <li>Pengawasan berkala oleh auditor MUI</li>
      </ul>

      <h3>Produk yang Tersertifikasi</h3>
      <p>Semua 6 produk Disantara kini telah halal:</p>
      <ul>
        <li>Sabuya (Sabun Lidah Buaya)</li>
        <li>Sabulawa (Sabun Temulawak)</li>
        <li>Ja Candy (Permen Jahe)</li>
        <li>Teh Seruas (Teh Celup Lengkuas Sereh)</li>
        <li>Kunira (Sirup Kunyit)</li>
        <li>Kencara (Sirup Kencur)</li>
      </ul>

      <h3>Ucapan Terima Kasih</h3>
      <p>"Kami mengucapkan terima kasih kepada seluruh tim MUI yang telah membimbing kami dalam proses sertifikasi. Terima kasih juga kepada para pengrajin dan petani mitra kami yang telah berkomitmen untuk menjaga standar halal ini," ujar Bapak Ahmad, direktur Disantara.</p>

      <p>Logo halal MUI kini tertera di setiap kemasan produk Disantara sebagai jaminan kualitas dan kehalalan produk kami.</p>
    `
  },
  {
    id: "program-edukasi-sekolah",
    title: "Program Edukasi Herbal untuk Sekolah-Sekolah",
    date: "28 Januari 2026",
    category: "Program",
    author: "Tim Disantara",
    excerpt: "Disantara meluncurkan program edukasi gratis tentang tanaman herbal untuk siswa SD dan SMP di Kudus, menjangkau 10 sekolah pada tahap pertama.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwc3R1ZGVudHMlMjBsZWFybmluZ3xlbnwxfHx8fDE3NDA1Nzc0NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    content: `
      <p>Disantara meluncurkan program Corporate Social Responsibility (CSR) terbaru: "Generasi Herbal Indonesia" - program edukasi gratis tentang tanaman herbal untuk siswa SD dan SMP di wilayah Kudus dan sekitarnya.</p>

      <h3>Latar Belakang Program</h3>
      <p>Indonesia kaya akan tanaman herbal, namun generasi muda saat ini semakin jauh dari pengetahuan tentang kekayaan alam ini. Program ini bertujuan untuk:</p>
      <ul>
        <li>Mengenalkan kembali tanaman herbal nusantara kepada generasi muda</li>
        <li>Mengajarkan manfaat kesehatan dari tanaman lokal</li>
        <li>Menanamkan kecintaan terhadap alam dan lingkungan</li>
        <li>Membuka wawasan tentang potensi ekonomi tanaman herbal</li>
      </ul>

      <h3>Kurikulum Program</h3>
      <p>Program ini dirancang untuk 8 sesi pertemuan dengan materi:</p>
      
      <h4>Untuk SD (Kelas 4-6)</h4>
      <ul>
        <li>Mengenal 10 tanaman herbal sekitar kita</li>
        <li>Cara menanam dan merawat tanaman herbal</li>
        <li>Eksperimen sederhana: membuat teh herbal</li>
        <li>Kunjungan ke kebun herbal Disantara</li>
      </ul>

      <h4>Untuk SMP (Kelas 7-9)</h4>
      <ul>
        <li>Kimia dasar tanaman herbal</li>
        <li>Manfaat kesehatan berdasarkan penelitian</li>
        <li>Praktik mengolah herbal menjadi produk</li>
        <li>Peluang bisnis dan kewirausahaan herbal</li>
      </ul>

      <h3>Sekolah Peserta Tahap 1</h3>
      <p>10 sekolah yang akan mengikuti program ini:</p>
      <ol>
        <li>SD Negeri 1 Wates</li>
        <li>SD Negeri 2 Wates</li>
        <li>SD Muhammadiyah Undaan</li>
        <li>SMP Negeri 1 Undaan</li>
        <li>SMP Negeri 2 Undaan</li>
        <li>SMP Islam Al-Ikhlas</li>
        <li>SD Negeri 3 Karanganyar</li>
        <li>SD Negeri 1 Cendono</li>
        <li>SMP Negeri 3 Kudus</li>
        <li>SMP Kristen Kudus</li>
      </ol>

      <h3>Fasilitas untuk Sekolah</h3>
      <p>Setiap sekolah peserta akan mendapatkan:</p>
      <ul>
        <li>Greenhouse mini untuk praktik menanam</li>
        <li>Bibit 20 jenis tanaman herbal</li>
        <li>Modul pembelajaran bergambar</li>
        <li>Kunjungan gratis ke fasilitas Disantara</li>
        <li>Kompetisi "Young Herbalist" dengan hadiah total Rp 10 juta</li>
      </ul>

      <h3>Target Jangka Panjang</h3>
      <p>Pada tahun 2027, kami menargetkan program ini menjangkau 50 sekolah di Jawa Tengah. Kami juga berencana membuat kompetisi tingkat provinsi untuk siswa terbaik.</p>

      <p>"Anak-anak adalah masa depan. Dengan mengenalkan mereka pada kekayaan herbal nusantara sejak dini, kami berharap mereka akan menjadi generasi yang mencintai dan melestarikan alam Indonesia," ujar Ibu Dewi, koordinator program.</p>

      <h3>Cara Sekolah Mendaftar</h3>
      <p>Sekolah yang berminat mengikuti program di tahap berikutnya dapat menghubungi:</p>
      <ul>
        <li>Email: csr@disantara.id</li>
        <li>Telepon: (0291) 123-4567</li>
        <li>WhatsApp: 0812-3456-7890</li>
      </ul>
    `
  },
  {
    id: "ekspansi-produk-2026",
    title: "Rencana Ekspansi: 10 Produk Baru di 2026",
    date: "15 Januari 2026",
    category: "Pengumuman",
    author: "Tim Disantara",
    excerpt: "Disantara mengumumkan rencana ambisius untuk meluncurkan 10 produk herbal baru sepanjang tahun 2026 untuk melengkapi rangkaian produk yang ada.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwcHJvZHVjdHMlMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzQwNTc3NDUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    content: `
      <p>Memasuki tahun 2026, Disantara mengumumkan rencana ekspansi produk yang ambisius. Kami akan meluncurkan 10 produk herbal baru untuk melengkapi 6 produk existing kami, menjadikan total 16 produk pada akhir tahun 2026.</p>

      <h3>Kategori Produk Baru</h3>
      <p>Produk-produk baru ini akan terbagi dalam 4 kategori utama:</p>

      <h4>1. Perawatan Kulit (4 Produk)</h4>
      <ul>
        <li><strong>Masker Wajah Spirulina</strong> - Untuk detoksifikasi dan mencerahkan kulit</li>
        <li><strong>Scrub Kopi Robusta</strong> - Exfoliator alami dari kopi lokal Kudus</li>
        <li><strong>Serum Wajah Daun Kelor</strong> - Anti-aging dengan superfood lokal</li>
        <li><strong>Lip Balm Madu</strong> - Pelembab bibir dari madu hutan asli</li>
      </ul>

      <h4>2. Minuman Kesehatan (3 Produk)</h4>
      <ul>
        <li><strong>Jamu Instan Beras Kencur</strong> - Praktis, tinggal seduh</li>
        <li><strong>Wedang Uwuh Kemasan</strong> - Minuman tradisional dalam kemasan modern</li>
        <li><strong>Juice Mengkudu Organik</strong> - Untuk kesehatan pencernaan</li>
      </ul>

      <h4>3. Aromaterapi (2 Produk)</h4>
      <ul>
        <li><strong>Essential Oil Cengkeh</strong> - Aroma khas Kudus untuk relaksasi</li>
        <li><strong>Lilin Aromaterapi Melati</strong> - Handmade dengan soy wax</li>
      </ul>

      <h4>4. Makanan Sehat (1 Produk)</h4>
      <ul>
        <li><strong>Granola Tempe</strong> - Superfood lokal untuk sarapan sehat</li>
      </ul>

      <h3>Timeline Peluncuran</h3>
      <p>Produk-produk ini akan diluncurkan secara bertahap:</p>
      <ul>
        <li><strong>Q1 2026 (Maret)</strong> - Masker Spirulina, Scrub Kopi</li>
        <li><strong>Q2 2026 (Juni)</strong> - Jamu Beras Kencur, Wedang Uwuh, Serum Kelor</li>
        <li><strong>Q3 2026 (September)</strong> - Essential Oil Cengkeh, Lip Balm Madu</li>
        <li><strong>Q4 2026 (Desember)</strong> - Lilin Aromaterapi, Juice Mengkudu, Granola Tempe</li>
      </ul>

      <h3>Riset dan Pengembangan</h3>
      <p>Setiap produk telah melalui riset mendalam selama 6-12 bulan. Tim R&D kami bekerja sama dengan:</p>
      <ul>
        <li>Universitas Gadjah Mada - Fakultas Farmasi</li>
        <li>Balai Penelitian Tanaman Rempah dan Obat (Balittro)</li>
        <li>Herbalis tradisional berpengalaman dari berbagai daerah</li>
      </ul>

      <h3>Dampak untuk Mitra Petani</h3>
      <p>Ekspansi ini akan membuka peluang bagi 300 petani baru untuk bergabung dengan Disantara. Kami akan membutuhkan pasokan:</p>
      <ul>
        <li>Spirulina - 50 petani baru</li>
        <li>Kopi Robusta - 80 petani baru</li>
        <li>Daun Kelor - 60 petani baru</li>
        <li>Cengkeh - 40 petani baru</li>
        <li>Bunga Melati - 30 petani baru</li>
        <li>Mengkudu - 40 petani baru</li>
      </ul>

      <h3>Investasi dan Fasilitas Baru</h3>
      <p>Untuk mendukung ekspansi ini, Disantara akan menginvestasikan Rp 2 miliar untuk:</p>
      <ul>
        <li>Membangun fasilitas produksi baru seluas 500 m²</li>
        <li>Membeli peralatan modern untuk ekstraksi essential oil</li>
        <li>Merekrut 50 karyawan baru</li>
        <li>Upgrading sistem quality control</li>
      </ul>

      <h3>Pre-Order Special</h3>
      <p>Pelanggan setia Disantara akan mendapat kesempatan pre-order produk baru dengan diskon hingga 30%. Daftarkan email Anda di website kami untuk mendapat notifikasi peluncuran.</p>

      <p>"Ini adalah tahun yang sangat menarik untuk Disantara. Kami berkomitmen untuk terus berinovasi sambil tetap menjaga kualitas dan nilai-nilai kami," tutup Bapak Ahmad, Direktur Disantara.</p>
    `
  }
];
