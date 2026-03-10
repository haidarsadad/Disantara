import { useState } from "react";
import { Book, Sprout, HandHeart, Package, Clock, Users, AlertCircle, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { guides, guideCategories, guideDifficulties, type Guide } from "../data/guides";
import { motion } from "motion/react";

export function PanduanPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("Semua");
  const [expandedGuide, setExpandedGuide] = useState<string | null>(null);

  const filteredGuides = guides.filter((guide) => {
    const categoryMatch = selectedCategory === "Semua" || guide.category === selectedCategory;
    const difficultyMatch = selectedDifficulty === "Semua" || guide.difficulty === selectedDifficulty;
    return categoryMatch && difficultyMatch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Menanam":
        return Sprout;
      case "Merawat":
        return HandHeart;
      case "Membuat Produk":
        return Package;
      default:
        return Book;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Pemula":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "Menengah":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Lanjutan":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  return (
    <PageTransition>
      <div className="py-12 bg-gradient-to-br from-background to-muted/30 min-h-screen">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-muted/30 via-background/50 to-muted/30 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center space-y-6 bg-white/50 dark:bg-card/50 backdrop-blur-xl rounded-2xl p-8 md:p-12 border border-white/20 shadow-xl">
              <div className="inline-block">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 backdrop-blur-md text-secondary text-sm font-medium border border-white/20">
                  <Book className="w-4 h-4" />
                  Panduan Lengkap
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Panduan Herbal Disantara
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Pelajari cara menanam, merawat, dan membuat produk herbal sendiri. Panduan lengkap untuk petani, pengrajin, dan orang awam.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white/50 dark:bg-card/50 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Category Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">
                      Kategori Panduan
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedCategory("Semua")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedCategory === "Semua"
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "bg-muted hover:bg-muted/80 text-muted-foreground"
                        }`}
                      >
                        Semua
                      </button>
                      {guideCategories.map((category) => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                            selectedCategory === category
                              ? "bg-primary text-primary-foreground shadow-md"
                              : "bg-muted hover:bg-muted/80 text-muted-foreground"
                          }`}
                        >
                          {(() => {
                            const Icon = getCategoryIcon(category);
                            return <Icon className="w-4 h-4" />;
                          })()}
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Difficulty Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">
                      Tingkat Kesulitan
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedDifficulty("Semua")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedDifficulty === "Semua"
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "bg-muted hover:bg-muted/80 text-muted-foreground"
                        }`}
                      >
                        Semua
                      </button>
                      {guideDifficulties.map((difficulty) => (
                        <button
                          key={difficulty}
                          onClick={() => setSelectedDifficulty(difficulty)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedDifficulty === difficulty
                              ? "bg-primary text-primary-foreground shadow-md"
                              : "bg-muted hover:bg-muted/80 text-muted-foreground"
                          }`}
                        >
                          {difficulty}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Menampilkan <span className="font-semibold text-foreground">{filteredGuides.length}</span> panduan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Guides List */}
        <section className="py-12 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto space-y-8">
              {filteredGuides.map((guide, index) => {
                const Icon = getCategoryIcon(guide.category);
                const isExpanded = expandedGuide === guide.id;

                return (
                  <motion.div
                    key={guide.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white/50 dark:bg-card/50 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 shadow-xl"
                  >
                    {/* Guide Header */}
                    <div className="p-6 md:p-8">
                      <div className="grid md:grid-cols-3 gap-6">
                        {/* Image */}
                        <div className="md:col-span-1">
                          <div className="aspect-square rounded-xl overflow-hidden shadow-lg">
                            <ImageWithFallback
                              src={guide.image}
                              alt={guide.title}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </div>

                        {/* Info */}
                        <div className="md:col-span-2 space-y-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                              <Icon className="w-4 h-4" />
                              {guide.category}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(guide.difficulty)}`}>
                              {guide.difficulty}
                            </span>
                          </div>

                          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                            {guide.title}
                          </h2>

                          <p className="text-muted-foreground leading-relaxed">
                            {guide.description}
                          </p>

                          <div className="grid grid-cols-2 gap-4 pt-2">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="w-5 h-5 text-primary" />
                              <div>
                                <div className="text-xs">Durasi</div>
                                <div className="text-sm font-medium text-foreground">{guide.duration}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Users className="w-5 h-5 text-primary" />
                              <div>
                                <div className="text-xs">Target</div>
                                <div className="text-sm font-medium text-foreground">{guide.targetAudience}</div>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setExpandedGuide(isExpanded ? null : guide.id)}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="w-5 h-5" />
                                Tutup Panduan
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-5 h-5" />
                                Lihat Panduan Lengkap
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-border"
                      >
                        <div className="p-6 md:p-8 space-y-8 bg-muted/30">
                          {/* Materials & Tools */}
                          <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white/50 dark:bg-card/50 rounded-xl p-6 border border-white/20">
                              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                <Package className="w-5 h-5 text-primary" />
                                Bahan yang Dibutuhkan
                              </h3>
                              <ul className="space-y-2">
                                {guide.materials.map((material, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span>{material}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="bg-white/50 dark:bg-card/50 rounded-xl p-6 border border-white/20">
                              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                <Package className="w-5 h-5 text-primary" />
                                Alat yang Dibutuhkan
                              </h3>
                              <ul className="space-y-2">
                                {guide.tools.map((tool, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span>{tool}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Steps */}
                          <div>
                            <h3 className="text-2xl font-bold text-foreground mb-6">
                              Langkah-Langkah
                            </h3>
                            <div className="space-y-6">
                              {guide.steps.map((step, idx) => (
                                <div
                                  key={idx}
                                  className="bg-white/50 dark:bg-card/50 rounded-xl p-6 border border-white/20"
                                >
                                  <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                                      <span className="text-lg font-bold text-primary-foreground">
                                        {idx + 1}
                                      </span>
                                    </div>
                                    <div className="flex-1 space-y-3">
                                      <h4 className="text-xl font-semibold text-foreground">
                                        {step.title}
                                      </h4>
                                      <p className="text-muted-foreground leading-relaxed">
                                        {step.description}
                                      </p>
                                      {step.tips && step.tips.length > 0 && (
                                        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                                          <h5 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2 flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4" />
                                            Tips:
                                          </h5>
                                          <ul className="space-y-1.5">
                                            {step.tips.map((tip, tipIdx) => (
                                              <li
                                                key={tipIdx}
                                                className="text-sm text-blue-800 dark:text-blue-200 flex items-start gap-2"
                                              >
                                                <span className="text-blue-500 mt-1">•</span>
                                                <span>{tip}</span>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Warnings */}
                          {guide.warnings && guide.warnings.length > 0 && (
                            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
                              <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-4 flex items-center gap-2">
                                <AlertCircle className="w-5 h-5" />
                                Peringatan Penting
                              </h3>
                              <ul className="space-y-2">
                                {guide.warnings.map((warning, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2 text-red-800 dark:text-red-200"
                                  >
                                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                    <span>{warning}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Benefits */}
                          <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                            <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-4 flex items-center gap-2">
                              <CheckCircle2 className="w-5 h-5" />
                              Manfaat & Keuntungan
                            </h3>
                            <ul className="space-y-2">
                              {guide.benefits.map((benefit, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-green-800 dark:text-green-200"
                                >
                                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {filteredGuides.length === 0 && (
              <div className="text-center py-20">
                <div className="inline-block p-6 bg-white/50 dark:bg-card/50 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl">
                  <Book className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Tidak Ada Panduan
                  </h3>
                  <p className="text-muted-foreground">
                    Tidak ada panduan yang sesuai dengan filter yang dipilih.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary via-primary to-accent">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
                Ada Pertanyaan Tentang Panduan Ini?
              </h2>
              <p className="text-lg text-primary-foreground/90">
                Tim kami siap membantu Anda dengan pertanyaan atau panduan lebih lanjut. Jangan ragu untuk menghubungi kami!
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="/layanan-informasi"
                  className="px-6 py-3 rounded-lg bg-white text-primary hover:bg-white/90 transition-colors font-medium"
                >
                  Hubungi Kami
                </a>
                <a
                  href="/berita"
                  className="px-6 py-3 rounded-lg border-2 border-white text-white hover:bg-white/10 transition-colors font-medium"
                >
                  Lihat Berita & Tips
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
