import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import Favorites from "./pages/FavoritesPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import LocationPage from "./pages/LocationPage";
import CategoryPage from "./pages/CategoryPage";
import SearchPage from "./pages/SearchPage";
import ProfilePage from "./pages/ProfilePage";
import BrandPage from "./pages/BrandPage";
import BrandsPage from "./pages/BrandsPage";
import ProductsPage from "./pages/ProductsPage";
import BlogPage from "./pages/BlogPage";
import AboutPage from "./pages/AboutPage";
import FAQPage from "./pages/FAQPage";
import NotFoundPage from "./pages/NotFoundPage";
import ScrollToTop from "./components/common/ScrollToTop";
import PageLoader from "./components/ui/PageLoader";

export default function App() {
  return (
    <BrowserRouter>
      <PageLoader />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/product/:id" element={<ProductPage />} />

        <Route path="/favorites" element={<Favorites />} />

        <Route path="/cart" element={<CartPage />} />

        <Route path="/checkout" element={<CheckoutPage />} />

        <Route path="/location" element={<LocationPage />} />

        <Route path="/category/:categorySlug" element={<CategoryPage />} />

        <Route
          path="/category/:categorySlug/:subcategorySlug"
          element={<CategoryPage />}
        />

        <Route path="/search" element={<SearchPage />} />

        <Route path="/profile" element={<ProfilePage />} />

        <Route path="/brands" element={<BrandsPage />} />

        <Route path="/brand/:slug" element={<BrandPage />} />

        <Route path="/products/:filterType" element={<ProductsPage />} />

        <Route path="/blog/:id" element={<BlogPage />} />

        <Route path="/haqqimizda" element={<AboutPage />} />

        <Route path="/faq" element={<FAQPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
