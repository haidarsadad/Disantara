export interface GuideStep {
  title: string;
  description: string;
  tips?: string[];
}

export interface Guide {
  id: string;
  title: string;
  category: "Menanam" | "Merawat" | "Membuat Produk";
  difficulty: "Pemula" | "Menengah" | "Lanjutan";
  duration: string;
  targetAudience: string;
  description: string;
  image: string;
  materials: string[];
  tools: string[];
  steps: GuideStep[];
  warnings?: string[];
  benefits: string[];
}

export const guides: Guide[] = [
  // MENANAM
  {
    id: "menanam-lidah-buaya",
    title: "Cara Menanam Lidah Buaya",
    category: "Menanam",
    difficulty: "Pemula",
    duration: "1-2 jam persiapan, 3-6 bulan panen",
    targetAudience: "Petani, Orang Awam",
    description: "Panduan lengkap menanam lidah buaya dari bibit hingga siap panen. Lidah buaya sangat mudah dirawat dan cocok untuk pemula.",
    image: "https://images.unsplash.com/photo-1676410408633-79228457cec4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbG9lJTIwdmVyYSUyMHBsYW50JTIwZ3Jvd2luZ3xlbnwxfHx8fDE3NzIxMjY0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    materials: [
      "Bibit lidah buaya (anakan/pup)",
      "Tanah gembur",
      "Pasir",
      "Kompos organik",
      "Sekam bakar (opsional)"
    ],
    tools: [
      "Pot atau polybag (diameter min. 30cm)",
      "Sekop kecil/cangkul mini",
      "Sarung tangan berkebun",
      "Gembor/alat penyiram"
    ],
    steps: [
      {
        title: "Persiapan Media Tanam",
        description: "Campur tanah gembur, pasir, dan kompos dengan perbandingan 2:1:1. Pastikan media tanam memiliki drainase yang baik karena lidah buaya tidak suka tanah yang terlalu basah.",
        tips: [
          "Tambahkan sekam bakar untuk meningkatkan porositas tanah",
          "Pastikan pH tanah antara 6.0-7.0 (netral)",
          "Sterilkan media tanam dengan cara dijemur di bawah matahari 2-3 hari"
        ]
      },
      {
        title: "Memilih Bibit Berkualitas",
        description: "Pilih anakan lidah buaya yang sudah memiliki 3-4 daun dan tinggi minimal 10cm. Pastikan tidak ada tanda-tanda penyakit seperti bercak coklat atau daun yang layu.",
        tips: [
          "Bibit terbaik berasal dari indukan yang sehat dan produktif",
          "Hindari bibit yang terlalu muda (kurang dari 5cm)",
          "Periksa bagian akar - harus putih dan tidak busuk"
        ]
      },
      {
        title: "Proses Penanaman",
        description: "Isi pot dengan media tanam hingga 3/4 bagian. Buat lubang di tengah, masukkan bibit lidah buaya, lalu tutup dengan tanah. Tekan perlahan agar bibit berdiri tegak.",
        tips: [
          "Jangan menanam terlalu dalam - pangkal daun harus di atas permukaan tanah",
          "Sisakan 2-3cm ruang dari bibir pot untuk memudahkan penyiraman",
          "Siram sedikit setelah tanam, jangan terlalu basah"
        ]
      },
      {
        title: "Penempatan dan Adaptasi",
        description: "Tempatkan pot di lokasi yang teduh selama 1 minggu untuk adaptasi. Setelah itu, pindahkan ke tempat yang terkena sinar matahari pagi (6-10 pagi) minimal 4 jam per hari.",
        tips: [
          "Hindari sinar matahari langsung saat siang hari di minggu pertama",
          "Lokasi ideal: terkena matahari pagi, teduh saat siang",
          "Pastikan ada sirkulasi udara yang baik"
        ]
      },
      {
        title: "Perawatan Awal",
        description: "Siram 2-3 kali seminggu pada minggu pertama. Setelah itu, kurangi menjadi 1-2 kali seminggu. Lidah buaya lebih tahan kekeringan daripada kelebihan air.",
        tips: [
          "Siram hanya jika tanah sudah kering",
          "Hindari air menggenang di pangkal daun",
          "Waktu penyiraman terbaik: pagi atau sore hari"
        ]
      }
    ],
    warnings: [
      "Jangan menyiram terlalu banyak - akar lidah buaya mudah busuk jika terlalu basah",
      "Hindari pemupukan berlebihan - cukup 1 bulan sekali dengan pupuk organik",
      "Perhatikan hama seperti kutu putih - segera bersihkan jika ditemukan"
    ],
    benefits: [
      "Mudah dirawat, cocok untuk pemula",
      "Tahan terhadap cuaca kering",
      "Bisa dipanen dalam 6 bulan",
      "Satu tanaman bisa menghasilkan banyak anakan untuk diperbanyak"
    ]
  },
  {
    id: "menanam-jahe",
    title: "Cara Menanam Jahe di Polybag",
    category: "Menanam",
    difficulty: "Menengah",
    duration: "2-3 jam persiapan, 8-10 bulan panen",
    targetAudience: "Petani, Pengrajin",
    description: "Panduan menanam jahe dalam polybag untuk lahan terbatas. Cocok untuk skala rumahan maupun komersial kecil.",
    image: "https://images.unsplash.com/photo-1558534949-0a442809cb33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaW5nZXIlMjByb290JTIwZmFybWluZyUyMGluZG9uZXNpYXxlbnwxfHx8fDE3NzIxMjY0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    materials: [
      "Bibit jahe (rimpang berkualitas)",
      "Tanah gembur",
      "Pupuk kandang/kompos matang",
      "Sekam padi",
      "Abu sekam (opsional)"
    ],
    tools: [
      "Polybag ukuran 40x50cm",
      "Cangkul kecil",
      "Gembor",
      "Pisau/cutter untuk memotong rimpang"
    ],
    steps: [
      {
        title: "Persiapan Bibit Jahe",
        description: "Pilih rimpang jahe yang sehat, berumur 10-12 bulan, tidak busuk, dan memiliki 2-3 mata tunas. Potong rimpang dengan berat 25-60 gram per potongan.",
        tips: [
          "Pilih jahe dari varietas unggul (jahe gajah/emprit/merah sesuai kebutuhan)",
          "Pastikan setiap potongan memiliki minimal 2 mata tunas",
          "Keringkan potongan 1-2 hari setelah dipotong untuk mencegah pembusukan",
          "Rendam dalam larutan fungisida organik 15 menit sebelum tanam"
        ]
      },
      {
        title: "Pembuatan Media Tanam",
        description: "Campur tanah gembur, pupuk kandang matang, dan sekam padi dengan perbandingan 1:1:1. Pastikan media tanam gembur dan kaya nutrisi.",
        tips: [
          "Ayak tanah untuk menghilangkan batu dan kotoran",
          "Gunakan pupuk kandang yang sudah matang minimal 2 bulan",
          "Tambahkan abu sekam untuk menambah unsur kalium",
          "Pastikan pH media tanam 6.5-7.5"
        ]
      },
      {
        title: "Pengisian Polybag dan Penanaman",
        description: "Isi polybag dengan media tanam hingga 3/4 bagian. Letakkan rimpang jahe dengan posisi mata tunas menghadap ke atas. Tutup dengan tanah setebal 3-5cm.",
        tips: [
          "Buat lubang tanam sedalam 5cm di tengah polybag",
          "Letakkan rimpang secara horizontal",
          "Jangan menekan tanah terlalu keras",
          "Siram secukupnya setelah tanam"
        ]
      },
      {
        title: "Penempatan dan Naungan",
        description: "Tempatkan polybag di area yang teduh dengan intensitas cahaya 40-50%. Jahe membutuhkan naungan, tidak cocok dengan sinar matahari penuh.",
        tips: [
          "Gunakan paranet 60-70% jika menanam di area terbuka",
          "Pastikan ada sirkulasi udara yang baik",
          "Hindari genangan air di sekitar polybag",
          "Susun polybag dengan jarak 30-40cm antar pot"
        ]
      },
      {
        title: "Perawatan Rutin",
        description: "Siram secara rutin 1-2 kali sehari tergantung cuaca. Berikan pupuk organik cair setiap 2 minggu sekali mulai umur 2 bulan. Lakukan pembumbunan saat rimpang mulai terlihat di permukaan.",
        tips: [
          "Siram pagi dan sore hari",
          "Jangan sampai tanah kering atau terlalu basah",
          "Tambahkan media tanam saat rimpang terlihat (pembumbunan)",
          "Bersihkan gulma secara rutin"
        ]
      },
      {
        title: "Pemanenan",
        description: "Jahe siap panen saat berumur 8-10 bulan (jahe muda) atau 10-12 bulan (jahe tua). Ciri-ciri: daun menguning dan mulai mengering. Hentikan penyiraman 2 minggu sebelum panen.",
        tips: [
          "Jahe muda (8-10 bulan): untuk konsumsi segar, kandungan air tinggi",
          "Jahe tua (10-12 bulan): untuk rimpang kering, kandungan minyak atsiri tinggi",
          "Panen di pagi hari saat cuaca cerah",
          "Angkat polybag secara hati-hati agar rimpang tidak rusak"
        ]
      }
    ],
    warnings: [
      "Hindari tanah yang terlalu basah - dapat menyebabkan busuk rimpang",
      "Waspadai penyakit layu bakteri dan busuk rimpang",
      "Jangan menanam di lokasi bekas tanaman jahe tahun sebelumnya",
      "Perhatikan drainase agar tidak ada genangan air"
    ],
    benefits: [
      "Hemat lahan - bisa ditanam di pekarangan rumah",
      "Mudah dipindahkan sesuai kebutuhan",
      "Perawatan lebih terkontrol",
      "Produktivitas bisa mencapai 0.8-1.5 kg per polybag",
      "Bisa dilakukan sepanjang tahun"
    ]
  },

  // MERAWAT
  {
    id: "merawat-tanaman-herbal",
    title: "Cara Merawat Tanaman Herbal Harian",
    category: "Merawat",
    difficulty: "Pemula",
    duration: "15-30 menit per hari",
    targetAudience: "Petani, Orang Awam",
    description: "Panduan perawatan harian tanaman herbal agar tumbuh subur dan produktif. Cocok untuk berbagai jenis tanaman herbal.",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiJTIwZ2FyZGVuJTIwaW5kb25lc2iavl8xfHx8fDE3NDA1Nzc0NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    materials: [
      "Air bersih",
      "Pupuk organik cair (NPK)",
      "Pestisida organik (jika perlu)",
      "Kompos matang"
    ],
    tools: [
      "Gembor dengan kepala shower",
      "Gunting pangkas",
      "Sarung tangan",
      "Sprayer untuk pupuk cair"
    ],
    steps: [
      {
        title: "Penyiraman yang Tepat",
        description: "Siram tanaman di pagi hari (06.00-08.00) dan sore hari (16.00-18.00). Sesuaikan frekuensi dengan jenis tanaman dan cuaca.",
        tips: [
          "Tanaman rimpang (jahe, kunyit): siram 1-2x sehari, jangan sampai becek",
          "Tanaman daun (kelor, sereh): siram 2x sehari saat musim kemarau",
          "Lidah buaya: siram 2-3x seminggu saja",
          "Cek kelembaban tanah dengan jari sebelum menyiram"
        ]
      },
      {
        title: "Pemberian Pupuk Rutin",
        description: "Berikan pupuk organik cair setiap 2 minggu sekali. Untuk pupuk padat/kompos, berikan setiap 1-2 bulan sekali dengan cara ditabur di sekeliling pangkal batang.",
        tips: [
          "Waktu terbaik: pagi hari sebelum penyiraman",
          "Dosis pupuk cair: 5-10ml per liter air",
          "Jangan berikan pupuk saat tanaman sedang berbunga",
          "Gunakan pupuk organik agar produk tetap alami"
        ]
      },
      {
        title: "Penyiangan Gulma",
        description: "Bersihkan gulma/rumput liar di sekitar tanaman minimal 1 minggu sekali. Gulma akan menyerap nutrisi yang seharusnya untuk tanaman herbal.",
        tips: [
          "Cabut gulma hingga ke akarnya",
          "Lakukan saat tanah lembab agar mudah dicabut",
          "Gunakan sarung tangan untuk melindungi tangan",
          "Gulma yang dicabut bisa dijadikan kompos"
        ]
      },
      {
        title: "Pemangkasan dan Peremajaan",
        description: "Pangkas daun yang menguning, kering, atau terserang hama. Pemangkasan juga merangsang pertumbuhan tunas baru.",
        tips: [
          "Gunakan gunting yang tajam dan bersih",
          "Potong pada sudut 45 derajat",
          "Untuk tanaman daun: pangkas 1/3 bagian atas untuk merangsang percabangan",
          "Buang bagian yang dipangkas agar tidak jadi sarang penyakit"
        ]
      },
      {
        title: "Pengendalian Hama dan Penyakit",
        description: "Periksa tanaman setiap hari untuk mendeteksi hama atau penyakit sejak dini. Gunakan pestisida organik atau cara manual untuk pengendalian.",
        tips: [
          "Hama umum: ulat, kutu daun, tungau - semprot dengan air sabun atau pestisida nabati",
          "Penyakit jamur: kurangi penyiraman, tingkatkan sirkulasi udara",
          "Isolasi tanaman yang sakit agar tidak menular",
          "Pencegahan terbaik: jaga kebersihan kebun dan drainase yang baik"
        ]
      },
      {
        title: "Monitoring Pertumbuhan",
        description: "Catat pertumbuhan tanaman setiap minggu. Perhatikan tinggi tanaman, jumlah daun, dan tanda-tanda kesehatan lainnya.",
        tips: [
          "Buat jurnal berkebun sederhana",
          "Foto tanaman setiap bulan untuk membandingkan pertumbuhan",
          "Catat kapan pemupukan dan pemangkasan dilakukan",
          "Identifikasi masalah sejak dini dari perubahan warna daun atau pertumbuhan yang lambat"
        ]
      }
    ],
    warnings: [
      "Jangan menyiram saat siang hari - dapat membakar daun",
      "Hindari pupuk kimia berlebihan jika untuk konsumsi",
      "Jangan memangkas lebih dari 1/3 bagian tanaman sekaligus",
      "Pastikan alat pangkas steril untuk mencegah penyebaran penyakit"
    ],
    benefits: [
      "Tanaman tumbuh sehat dan produktif",
      "Hasil panen berkualitas tinggi",
      "Mencegah kerugian akibat hama dan penyakit",
      "Meningkatkan produktivitas hingga 30-40%"
    ]
  },

  // MEMBUAT PRODUK
  {
    id: "membuat-sabun-herbal",
    title: "Cara Membuat Sabun Herbal Cold Process",
    category: "Membuat Produk",
    difficulty: "Menengah",
    duration: "3-4 jam pembuatan, 4-6 minggu curing",
    targetAudience: "Pengrajin, Orang Awam",
    description: "Panduan lengkap membuat sabun herbal alami menggunakan metode cold process. Aman dan berkualitas tinggi.",
    image: "https://images.unsplash.com/photo-1730378616989-499041edc37a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaGFuZG1hZGUlMjBzb2FwJTIwYmFyc3xlbnwxfHx8fDE3NzIwOTYxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    materials: [
      "Minyak kelapa 400ml",
      "Minyak sawit 200ml",
      "Minyak zaitun 100ml",
      "NaOH (soda api) 95 gram",
      "Air destilasi 250ml",
      "Ekstrak herbal (lidah buaya/temulawak) 50ml",
      "Essential oil (opsional) 10ml"
    ],
    tools: [
      "Timbangan digital (akurasi 0.1g)",
      "2 wadah stainless steel",
      "Stick blender",
      "Termometer",
      "Spatula silikon",
      "Cetakan sabun silikon",
      "Sarung tangan karet",
      "Kacamata pelindung",
      "Masker"
    ],
    steps: [
      {
        title: "Persiapan dan Keamanan",
        description: "PENTING: Kenakan sarung tangan, kacamata pelindung, dan masker. Siapkan semua bahan dan alat. Pastikan ruangan berventilasi baik. Jauhkan anak-anak dan hewan peliharaan.",
        tips: [
          "NaOH sangat kaustik - hindari kontak dengan kulit",
          "Siapkan cuka untuk menetralkan jika terkena NaOH",
          "Bekerja di area yang luas dan tidak terganggu",
          "Tutup bahan makanan di sekitar area kerja"
        ]
      },
      {
        title: "Membuat Larutan Lye (NaOH)",
        description: "Tuang air destilasi ke dalam wadah stainless steel. Perlahan tambahkan NaOH ke dalam air (JANGAN SEBALIKNYA) sambil diaduk. Larutan akan panas (60-80°C) dan berasap. Biarkan dingin hingga 40-45°C.",
        tips: [
          "SELALU tuang NaOH ke air, BUKAN air ke NaOH (bisa meledak!)",
          "Aduk perlahan sampai NaOH larut sempurna",
          "Lakukan di area terbuka atau dengan exhaust fan",
          "Dinginkan dengan merendam wadah di air dingin jika terlalu panas"
        ]
      },
      {
        title: "Mencampur Minyak",
        description: "Campur semua minyak (kelapa, sawit, zaitun) dalam wadah stainless steel terpisah. Panaskan hingga 40-45°C. Pastikan suhu minyak dan larutan lye sama (±5°C).",
        tips: [
          "Gunakan termometer yang akurat",
          "Jika minyak kelapa beku, cairkan terlebih dulu dengan pemanasan lembut",
          "Campuran minyak harus transparan, bukan keruh",
          "Suhu ideal: 38-42°C untuk kedua larutan"
        ]
      },
      {
        title: "Proses Saponifikasi",
        description: "Tuang larutan lye perlahan ke dalam campuran minyak sambil diaduk konstan dengan stick blender. Blend selama 3-5 menit hingga mencapai 'trace' (kekentalan seperti mayones).",
        tips: [
          "Blend dengan pola angka 8 untuk pencampuran merata",
          "Trace tercapai saat adonan meninggalkan jejak di permukaan",
          "Jangan over-blend - bisa membuat sabun terlalu cepat mengeras",
          "Proses ini memakan waktu 5-15 menit tergantung minyak yang digunakan"
        ]
      },
      {
        title: "Menambahkan Bahan Tambahan",
        description: "Setelah mencapai light trace, tambahkan ekstrak herbal (lidah buaya/temulawak) dan essential oil. Aduk cepat dengan spatula hingga tercampur rata.",
        tips: [
          "Tambahkan bahan pada suhu tidak lebih dari 45°C",
          "Ekstrak herbal harus sudah disiapkan sebelumnya (gel lidah buaya murni atau ekstrak temulawak)",
          "Essential oil akan cepat menguap jika terlalu panas",
          "Aduk cepat tapi tidak sampai membuat gelembung udara"
        ]
      },
      {
        title: "Pencetakan dan Curing",
        description: "Tuang adonan sabun ke dalam cetakan. Tutup dengan plastik wrap dan handuk untuk menjaga suhu. Biarkan 24-48 jam hingga mengeras. Keluarkan dari cetakan dan potong sesuai ukuran. Cure selama 4-6 minggu di tempat kering dengan sirkulasi udara baik.",
        tips: [
          "Tuang adonan dari ketinggian rendah untuk menghindari gelembung",
          "Ketuk cetakan perlahan untuk mengeluarkan gelembung udara",
          "Sabun siap dikeluarkan saat sudah keras seperti keju cheddar",
          "Selama curing: balik sabun setiap minggu agar kering merata",
          "Curing lengkap = sabun lebih keras, tidak cepat lembek, dan pH aman"
        ]
      },
      {
        title: "Uji pH dan Pengemasan",
        description: "Setelah curing 4-6 minggu, uji pH sabun (harus 8-10). Lakukan zap test (sentuh ujung lidah - tidak boleh terasa seperti terkena listrik). Kemas dalam plastik wrap atau kertas lilin.",
        tips: [
          "Gunakan pH strip untuk pengujian",
          "Jika pH terlalu tinggi (>11), cure lebih lama",
          "Sabun yang sudah aman tidak terasa pedas/menyengat di lidah",
          "Simpan di tempat kering dan sejuk",
          "Label dengan tanggal pembuatan dan bahan"
        ]
      }
    ],
    warnings: [
      "NaOH sangat berbahaya - wajib menggunakan alat pelindung lengkap",
      "Jangan gunakan alat dari aluminium - akan bereaksi dengan NaOH",
      "Sabun belum aman digunakan sebelum curing 4-6 minggu",
      "Jika terkena NaOH, segera bilas dengan air mengalir 15 menit dan olesi cuka",
      "Simpan NaOH di tempat aman, jauh dari jangkauan anak-anak"
    ],
    benefits: [
      "Sabun 100% alami tanpa bahan kimia berbahaya",
      "Kualitas moisturizing tinggi karena kandungan gliserin alami",
      "Tahan lama (1 batang bisa 3-4 minggu)",
      "Bisa dikustomisasi sesuai kebutuhan kulit",
      "Nilai jual tinggi - 1 batang bisa dijual Rp 30.000-50.000"
    ]
  },
  {
    id: "membuat-sirup-herbal",
    title: "Cara Membuat Sirup Herbal (Kunyit/Kencur)",
    category: "Membuat Produk",
    difficulty: "Pemula",
    duration: "2-3 jam",
    targetAudience: "Pengrajin, Orang Awam",
    description: "Panduan mudah membuat sirup herbal dari kunyit atau kencur. Cocok untuk dijual atau konsumsi keluarga.",
    image: "https://images.unsplash.com/photo-1544145748-1f2980adf65a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBkcmluayUyMGluZG9uZXNpYXxlbnwxfHx8fDE3NDA1Nzc0NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    materials: [
      "Kunyit/kencur segar 500 gram",
      "Gula pasir 750 gram",
      "Air matang 1 liter",
      "Asam sitrat/jeruk nipis 2 sdm",
      "Garam 1/4 sdt (pengawet alami)",
      "Daun pandan 2 lembar (opsional)"
    ],
    tools: [
      "Blender",
      "Panci besar stainless steel",
      "Saringan halus/kain blacu",
      "Botol kaca steril",
      "Timbangan",
      "Sendok kayu"
    ],
    steps: [
      {
        title: "Persiapan Rimpang",
        description: "Cuci bersih kunyit/kencur segar. Kupas kulit tipis luarnya. Potong-potong kecil agar mudah diblender. Timbang 500 gram rimpang bersih.",
        tips: [
          "Pilih rimpang yang segar, tidak busuk, dan beraroma kuat",
          "Gunakan sarung tangan saat mengupas kunyit agar tangan tidak kuning",
          "Untuk kunyit: pilih yang berwarna orange tua (tua dan berkualitas)",
          "Untuk kencur: pilih yang putih bersih dan harum"
        ]
      },
      {
        title: "Pembuatan Ekstrak",
        description: "Blender rimpang dengan 500ml air hingga halus. Saring dengan kain blacu/saringan halus. Peras hingga ekstrak keluar maksimal. Sisihkan ampasnya.",
        tips: [
          "Blender dengan kecepatan tinggi agar benar-benar halus",
          "Saring 2-3 kali untuk hasil yang jernih",
          "Peras ampas dengan kuat agar sarinya keluar semua",
          "Ampas bisa digunakan untuk kompos atau masker wajah"
        ]
      },
      {
        title: "Pembuatan Sirup Gula",
        description: "Masak 500ml air dengan gula pasir dalam panci hingga mendidih. Aduk terus agar gula larut sempurna dan tidak gosong. Masak hingga kental seperti sirup (sekitar 15-20 menit).",
        tips: [
          "Api sedang agar gula tidak cepat gosong",
          "Aduk dengan sendok kayu, bukan metal",
          "Test kekentalan: angkat sendok, sirup harus menetes perlahan",
          "Jangan sampai terlalu kental - akan mengeras saat dingin"
        ]
      },
      {
        title: "Pencampuran Ekstrak dan Sirup",
        description: "Tuang ekstrak rimpang ke dalam sirup gula yang masih panas. Tambahkan asam sitrat, garam, dan daun pandan. Masak dengan api kecil selama 10 menit sambil terus diaduk.",
        tips: [
          "Masukkan ekstrak perlahan sambil diaduk",
          "Api kecil saja agar aroma herbal tidak hilang",
          "Asam sitrat sebagai pengawet alami dan menambah rasa segar",
          "Tes rasa: manis, sedikit asam, dan aroma herbal kuat"
        ]
      },
      {
        title: "Sterilisasi dan Pengemasan",
        description: "Matikan api, saring sekali lagi untuk memastikan tidak ada ampas. Tuang sirup panas ke dalam botol kaca steril. Tutup rapat saat masih panas untuk menciptakan vacuum seal.",
        tips: [
          "Sterilkan botol dengan merebus 10 menit atau oven 100°C selama 15 menit",
          "Tuang sirup saat masih panas (min 80°C)",
          "Isi botol hingga penuh, sisakan 1cm dari bibir",
          "Tutup langsung dan balik botol agar panas sterilkan tutup juga",
          "Biarkan dingin dalam posisi terbalik"
        ]
      },
      {
        title: "Penyimpanan dan Daya Tahan",
        description: "Simpan sirup di tempat sejuk dan kering. Sirup tertutup bisa tahan 3-6 bulan. Setelah dibuka, simpan di kulkas dan habiskan dalam 2 minggu.",
        tips: [
          "Label botol dengan tanggal pembuatan dan expired",
          "Jika ada endapan putih, itu normal - kocok sebelum digunakan",
          "Tanda sirup rusak: berbau asam, berubah warna, atau berjamur",
          "Untuk konsumsi: larutkan 2-3 sdm sirup dalam 200ml air dingin"
        ]
      }
    ],
    warnings: [
      "Pastikan semua alat steril untuk mencegah kontaminasi",
      "Jangan mengurangi gula terlalu banyak - gula adalah pengawet alami",
      "Jika menjual, pastikan mendapat izin PIRT dari Dinkes",
      "Perhatikan kebersihan tangan dan area kerja"
    ],
    benefits: [
      "Proses mudah dan tidak memerlukan alat khusus",
      "Modal kecil, keuntungan besar (margin 100-150%)",
      "Tahan lama tanpa pengawet kimia",
      "Manfaat kesehatan: meningkatkan imunitas, mengatasi diare, anti-inflamasi",
      "Bisa dikembangkan menjadi bisnis UMKM"
    ]
  },
  {
    id: "membuat-teh-celup-herbal",
    title: "Cara Membuat Teh Celup Herbal",
    category: "Membuat Produk",
    difficulty: "Pemula",
    duration: "3-4 jam (termasuk pengeringan)",
    targetAudience: "Pengrajin, Orang Awam",
    description: "Panduan membuat teh celup herbal dari lengkuas dan sereh. Produk praktis dan bernilai jual tinggi.",
    image: "https://images.unsplash.com/photo-1739099778372-6181f31c341c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjB0ZWElMjBiYWdzJTIwb3JnYW5pY3xlbnwxfHx8fDE3NzIxMjY0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    materials: [
      "Lengkuas segar 200 gram",
      "Sereh segar 100 gram",
      "Daun pandan 50 gram (opsional)",
      "Kantong teh celup kosong (food grade)",
      "Benang dan tag (opsional)"
    ],
    tools: [
      "Pisau tajam",
      "Talenan",
      "Oven atau dehidrator (atau sinar matahari)",
      "Timbangan digital",
      "Gunting",
      "Wadah kedap udara untuk penyimpanan"
    ],
    steps: [
      {
        title: "Persiapan Bahan Herbal",
        description: "Cuci bersih lengkuas dan sereh. Kupas kulit lengkuas, iris tipis setebal 2-3mm. Potong sereh menjadi bagian kecil 2-3cm. Jika pakai pandan, potong tipis juga.",
        tips: [
          "Irisan tipis akan lebih cepat kering dan aroma lebih keluar saat diseduh",
          "Gunakan pisau tajam agar irisan rapi dan tidak hancur",
          "Pilih lengkuas dan sereh yang masih segar dan harum",
          "Buang bagian yang sudah tua atau keras"
        ]
      },
      {
        title: "Proses Pengeringan",
        description: "Ada 3 metode pengeringan: 1) Oven suhu 50-60°C selama 2-3 jam, 2) Dehidrator suhu 50°C selama 3-4 jam, 3) Jemur di bawah sinar matahari 2-3 hari. Keringkan hingga bahan benar-benar kering dan renyah.",
        tips: [
          "Metode oven: balik bahan setiap 30 menit agar kering merata",
          "Metode matahari: jemur di atas tampah atau nampan, tutup dengan kain kasa agar tidak ada serangga",
          "Ciri kering sempurna: mudah patah, tidak lembab, warna tidak terlalu gelap",
          "Jangan terlalu panas saat mengeringkan - aroma herbal bisa hilang"
        ]
      },
      {
        title: "Pengecilan Ukuran",
        description: "Setelah kering, potong atau hancurkan bahan menjadi ukuran lebih kecil (sekitar 0.5-1cm). Bisa menggunakan gunting atau diblender kasar. Jangan terlalu halus menjadi bubuk.",
        tips: [
          "Ukuran yang tepat membuat seduhan lebih optimal",
          "Jika menggunakan blender, gunakan mode pulse (jangan continuous)",
          "Campur lengkuas dan sereh dengan perbandingan 2:1",
          "Simpan dalam wadah tertutup sementara"
        ]
      },
      {
        title: "Pengemasan dalam Kantong Teh",
        description: "Timbang 2-3 gram campuran herbal kering per kantong teh. Masukkan ke dalam kantong teh celup kosong. Tutup dengan cara melipat atau menyegel (tergantung jenis kantong).",
        tips: [
          "Gunakan kantong teh food grade yang aman untuk air panas",
          "Jangan terlalu penuh - beri ruang untuk ekspansi saat diseduh",
          "Pastikan kantong tertutup rapat agar isi tidak tumpah",
          "Jika ada tag dan benang, pasang untuk kemudahan penggunaan"
        ]
      },
      {
        title: "Quality Control",
        description: "Test beberapa kantong teh dengan cara diseduh air panas 200ml selama 3-5 menit. Cek aroma, warna, dan rasa. Pastikan tidak ada rasa aneh atau bau apek.",
        tips: [
          "Warna seduhan harus kuning keemasan",
          "Aroma harum lengkuas dan sereh harus keluar",
          "Rasa: hangat, sedikit pedas dari lengkuas, segar dari sereh",
          "Jika ada masalah, cek kembali proses pengeringan"
        ]
      },
      {
        title: "Pengemasan Akhir dan Penyimpanan",
        description: "Kemas teh celup dalam kemasan kedap udara (plastik PP atau aluminium foil). Tambahkan silica gel untuk menjaga kekeringan. Label dengan informasi produk, tanggal kadaluarsa (6-12 bulan), dan cara seduh.",
        tips: [
          "Kemasan satuan: 5-10 kantong per box",
          "Desain label yang menarik untuk nilai jual",
          "Simpan di tempat kering, sejuk, terhindar dari sinar matahari langsung",
          "Jika dijual, cantumkan informasi: komposisi, manfaat, cara seduh, izin PIRT"
        ]
      }
    ],
    warnings: [
      "Pastikan bahan benar-benar kering untuk mencegah jamur",
      "Gunakan kantong teh yang food grade dan tahan panas",
      "Jangan menyimpan di tempat lembab",
      "Untuk dijual komersial, wajib ada izin PIRT dari Dinkes"
    ],
    benefits: [
      "Produk praktis dan mudah dibawa",
      "Nilai jual tinggi - 1 box (10 kantong) bisa Rp 15.000-25.000",
      "Tahan lama (6-12 bulan jika dikemas dengan baik)",
      "Manfaat kesehatan: mengatasi ISPA, menghangatkan tubuh, anti-inflamasi",
      "Tidak memerlukan modal besar untuk memulai"
    ]
  }
];

export const guideCategories = ["Menanam", "Merawat", "Membuat Produk"] as const;
export const guideDifficulties = ["Pemula", "Menengah", "Lanjutan"] as const;