import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { ProductListPage } from "./pages/ProductListPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { PanduanPage } from "./pages/PanduanPage";
import { LayananInformasiPage } from "./pages/ContactPage";
import { BeritaPage } from "./pages/BeritaPage";
import { BeritaDetailPage } from "./pages/BeritaDetailPage";
import { RootLayout } from "./layouts/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "products", Component: ProductListPage },
      { path: "products/:id", Component: ProductDetailPage },
      { path: "berita", Component: BeritaPage },
      { path: "berita/:id", Component: BeritaDetailPage },
      { path: "panduan", Component: PanduanPage },
      { path: "layanan-informasi", Component: LayananInformasiPage },
    ],
  },
]);