import { Heart, Leaf, Users, Award } from "lucide-react";
import { BenefitCard } from "../components/BenefitCard";
import { PageTransition } from "../components/PageTransition";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax transforms untuk berbagai elemen
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const valuesY = useTransform(scrollYProgress, [0.4, 0.8], [50, -50]);
  const missionY = useTransform(scrollYProgress, [0.5, 0.9], [30, -30]);

  return (
    <PageTransition>
      <div ref={containerRef} className="relative py-12 bg-gradient-to-br from-background to-muted/30 min-h-screen">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-muted/30 via-background/50 to-muted/30 backdrop-blur-sm overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              style={{ y: heroY }}
              className="max-w-4xl mx-auto text-center space-y-6 bg-white/50 dark:bg-card/50 backdrop-blur-xl rounded-2xl p-8 md:p-12 border border-white/20 shadow-xl"
            >
              <div className="inline-block">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 backdrop-blur-md text-secondary text-sm font-medium border border-white/20">
                  <Leaf className="w-4 h-4" />
                  Tentang Disantara
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Kisah Kami
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Perjalanan kami dimulai dengan hasrat sederhana: membawa produk alami berkualitas tinggi ke rumah-rumah Indonesia sambil mendukung komunitas lokal.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-transparent">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6 bg-white/50 dark:bg-card/50 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-xl">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Dari Hati, Untuk Anda
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Disantara didirikan pada tahun 2026 dengan misi sederhana namun kuat: menyediakan produk alami berkualitas tinggi yang dibuat dengan cara tradisional dan bahan-bahan yang bersumber secara berkelanjutan.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Kami bekerja sama dengan pengrajin lokal berbakat di Desa Wates, Undaan, Kudus, memastikan setiap produk dibuat dengan perhatian dan keahlian yang luar biasa. Dari kebun dan sawah di sekitar desa, kami berkomitmen untuk mendukung komunitas lokal dengan memanfaatkan bahan-bahan herbal alami yang tumbuh di wilayah tersebut.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Setiap pembelian tidak hanya membawa produk berkualitas ke rumah Anda, tetapi juga mendukung mata pencaharian ratusan petani dan pengrajin lokal di Desa Wates.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Nilai-Nilai Kami
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Prinsip-prinsip yang memandu setiap keputusan dan tindakan kami.
              </p>
            </div>
            <motion.div
              style={{ y: valuesY }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <BenefitCard
                icon={Leaf}
                title="Berkelanjutan"
                description="Kami berkomitmen pada praktik yang ramah lingkungan dan berkelanjutan dalam setiap aspek bisnis kami."
              />
              <BenefitCard
                icon={Heart}
                title="Kualitas"
                description="Hanya bahan-bahan terbaik dan proses pembuatan yang teliti untuk menghasilkan produk berkualitas tinggi."
              />
              <BenefitCard
                icon={Users}
                title="Komunitas"
                description="Mendukung dan memberdayakan pengrajin serta petani lokal adalah inti dari misi kami."
              />
              <BenefitCard
                icon={Award}
                title="Transparansi"
                description="Kami percaya pada kejujuran penuh tentang asal-usul dan proses pembuatan produk kami."
              />
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <motion.div
                style={{ y: missionY }}
                className="bg-gradient-to-br from-primary via-primary to-accent rounded-2xl p-8 md:p-12 text-center space-y-6"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
                  Misi Kami
                </h2>
                <p className="text-lg text-primary-foreground/90 leading-relaxed">
                  Menyediakan produk alami berkualitas tinggi yang dibuat secara etis, sambil memberdayakan komunitas lokal dan melestarikan tradisi pembuatan handmade Indonesia. Kami percaya bahwa produk yang baik untuk Anda juga harus baik untuk planet dan masyarakat.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Team/Commitment Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Komitmen Kami
              </h2>
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-secondary/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-secondary">100%</span>
                  </div>
                  <h3 className="font-semibold text-foreground">Alami</h3>
                  <p className="text-sm text-muted-foreground">
                    Tanpa bahan kimia berbahaya atau aditif sintetis
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-secondary/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-secondary">500+</span>
                  </div>
                  <h3 className="font-semibold text-foreground">Pengrajin</h3>
                  <p className="text-sm text-muted-foreground">
                    Mitra pengrajin dan petani lokal di Desa Wates, Undaan, Kudus
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-secondary/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-secondary">2026</span>
                  </div>
                  <h3 className="font-semibold text-foreground">Didirikan</h3>
                  <p className="text-sm text-muted-foreground">
                    Memulai perjalanan mendukung pengrajin lokal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}