export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured: boolean;
  ingredients?: string[];
  benefits?: string[];
  composition?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Sabuya (Sabun Lidah Buaya)",
    description: "Sabun alami handmade dengan ekstrak lidah buaya untuk mengatasi berbagai gangguan kulit seperti iritasi, gatal, dan kulit kering.",
    price: 15000,
    image: "https://images.unsplash.com/photo-1730378616989-499041edc37a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbG9lJTIwdmVyYSUyMHNvYXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MjExMzc2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Perawatan Kulit",
    featured: true,
    ingredients: ["Ekstrak Lidah Buaya", "Minyak Kelapa", "Minyak Zaitun", "Glycerin Alami"],
    benefits: [
      "Mengatasi iritasi kulit",
      "Meredakan gatal-gatal",
      "Melembapkan kulit kering",
      "Cocok untuk kulit sensitif"
    ],
    composition: "Sabun 100g dibuat secara handmade dari pengrajin Desa Wates. Mengandung ekstrak lidah buaya segar yang dipetik langsung dari kebun lokal, diformulasikan khusus untuk mengatasi gangguan kulit."
  },
  {
    id: "2",
    name: "Sabulawa (Sabun Temulawak)",
    description: "Sabun herbal dengan ekstrak temulawak alami untuk mencerahkan dan mengatasi masalah kulit kusam serta flek hitam.",
    price: 15000,
    image: "https://images.unsplash.com/photo-1604565750665-3501b2c00194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJtZXJpYyUyMHNvYXAlMjBoYW5kbWFkZXxlbnwxfHx8fDE3NzIxMTM3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Perawatan Kulit",
    featured: true,
    ingredients: ["Ekstrak Temulawak", "Minyak Kelapa", "Shea Butter", "Vitamin E"],
    benefits: [
      "Mencerahkan kulit kusam",
      "Mengatasi flek hitam",
      "Menghaluskan tekstur kulit",
      "Antioksidan alami"
    ],
    composition: "Sabun 100g dengan temulawak pilihan yang ditanam di area Desa Wates. Proses pembuatan tradisional mempertahankan khasiat temulawak untuk kesehatan kulit."
  },
  {
    id: "3",
    name: "Ja Candy (Permen Jahe)",
    description: "Permen jahe alami untuk membantu meredakan batuk dan gangguan infeksi saluran pernapasan atas (ISPA).",
    price: 12000,
    image: "https://images.unsplash.com/photo-1596769969474-24c6a9f6101b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaW5nZXIlMjBjYW5keSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MjExMzc2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Makanan",
    featured: true,
    ingredients: ["Jahe Merah", "Gula Aren", "Madu Murni", "Air Perasan Jeruk Nipis"],
    benefits: [
      "Meredakan batuk dan tenggorokan",
      "Menghangatkan badan",
      "Membantu mengatasi ISPA",
      "Meningkatkan daya tahan tubuh"
    ],
    composition: "Kemasan 150g berisi permen jahe yang dibuat dari jahe merah pilihan. Diracik secara tradisional oleh pengrajin Desa Wates tanpa bahan pengawet."
  },
  {
    id: "4",
    name: "Teh Seruas (Teh Celup Lengkuas & Sereh)",
    description: "Teh celup herbal kombinasi lengkuas dan sereh yang berkhasiat untuk meredakan gejala ISPA dan meningkatkan imunitas tubuh.",
    price: 18000,
    image: "https://images.unsplash.com/photo-1615205597144-5c7c885291d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjB0ZWElMjBiYWclMjBnYWxhbmdhbHxlbnwxfHx8fDE3NzIxMTM3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Minuman",
    featured: true,
    ingredients: ["Lengkuas", "Sereh", "Daun Pandan", "Jahe"],
    benefits: [
      "Meredakan gangguan pernapasan",
      "Menghangatkan tubuh",
      "Meningkatkan sistem imun",
      "Aroma menenangkan"
    ],
    composition: "10 kantong teh celup @ 2g. Lengkuas dan sereh dipanen dari kebun organik di Desa Wates, dikeringkan alami dan dikemas higienis untuk menjaga khasiat herbal."
  },
  {
    id: "5",
    name: "Kunira (Sirup Kunyit)",
    description: "Sirup kunyit alami untuk membantu mengatasi diare dan gangguan pencernaan dengan rasa yang nikmat.",
    price: 25000,
    image: "https://images.unsplash.com/photo-1708146646005-30597857a7c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJtZXJpYyUyMHN5cnVwJTIwZHJpbmt8ZW58MXx8fHwxNzcyMTEzNzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Minuman",
    featured: true,
    ingredients: ["Kunyit Segar", "Gula Aren", "Madu", "Jeruk Nipis", "Air Mineral"],
    benefits: [
      "Mengatasi diare",
      "Meredakan gangguan pencernaan",
      "Anti-inflamasi alami",
      "Meningkatkan kesehatan lambung"
    ],
    composition: "Botol 300ml sirup kunyit yang dibuat dari kunyit segar pilihan. Diproduksi secara higienis oleh pengrajin Desa Wates dengan resep tradisional yang sudah teruji turun temurun."
  },
  {
    id: "6",
    name: "Kencara (Sirup Kencur)",
    description: "Sirup kencur tradisional yang efektif untuk mengatasi diare, meningkatkan nafsu makan, dan melancarkan pencernaan.",
    price: 25000,
    image: "https://images.unsplash.com/photo-1722931303388-527993417e23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBzeXJ1cCUyMGJvdHRsZSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MjExMzc2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Minuman",
    featured: false,
    ingredients: ["Kencur Segar", "Gula Aren", "Madu Murni", "Asam Jawa", "Air Mineral"],
    benefits: [
      "Mengatasi diare",
      "Meningkatkan nafsu makan",
      "Melancarkan pencernaan",
      "Menambah stamina tubuh"
    ],
    composition: "Botol 300ml sirup kencur premium. Kencur dipilih dari tanaman terbaik di Desa Wates, diolah secara tradisional untuk mempertahankan khasiat maksimal dalam mengatasi gangguan pencernaan."
  }
];