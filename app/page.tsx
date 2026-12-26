import { StoreNavbar } from "@/components/store/navbar";
import { HeroRailSection } from "@/components/store/hero-section";
import { CatalogSection } from "@/components/store/catalog-section";
import { LookbookSection } from "@/components/store/lookbook-section";
import { CraftSection } from "@/components/store/craft-section";
import { StoreFooter } from "@/components/store/footer";
import { ProductDetailModal } from "@/components/store/product-detail-modal";
import { CartDrawer } from "@/components/store/cart-drawer";
import { WishlistDrawer } from "@/components/store/wishlist-drawer";
import { SearchModal } from "@/components/store/search-modal";
import { CheckoutModal } from "@/components/store/checkout-modal";
import { ToastViewport } from "@/components/store/toast-viewport";

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background text-foreground">
      <StoreNavbar />

      <main className="flex-1">
        <HeroRailSection />
        <CatalogSection />
        <LookbookSection />
        <CraftSection />
      </main>

      <StoreFooter />

      {/* Interactive overlays */}
      <ProductDetailModal />
      <CartDrawer />
      <WishlistDrawer />
      <SearchModal />
      <CheckoutModal />
      <ToastViewport />
    </div>
  );
}
