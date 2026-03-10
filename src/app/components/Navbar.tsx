import { useState } from "react";
import { Link } from "react-router";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/70 dark:bg-card/70 border-b border-white/20 backdrop-blur-xl shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/90 backdrop-blur-md flex items-center justify-center shadow-md">
              <ShoppingBag className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg text-foreground">Disantara</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Beranda
            </Link>
            <Link
              to="/products"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Produk
            </Link>
            <Link
              to="/berita"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Berita
            </Link>
            <Link
              to="/panduan"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Panduan
            </Link>
            <Link
              to="/layanan-informasi"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Layanan Informasi
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link to="/products">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Belanja Sekarang
                </Button>
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
              >
                Beranda
              </Link>
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
              >
                Produk
              </Link>
              <Link
                to="/berita"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
              >
                Berita
              </Link>
              <Link
                to="/panduan"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
              >
                Panduan
              </Link>
              <Link
                to="/layanan-informasi"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
              >
                Layanan Informasi
              </Link>
              <Link to="/products">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground mt-2 w-full">
                  Belanja Sekarang
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}