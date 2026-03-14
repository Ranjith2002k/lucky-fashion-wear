import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

const WishlistPage = () => {
  const { wishlist } = useStore();
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <h1 className="font-display text-3xl md:text-4xl tracking-wider mb-10">Wishlist</h1>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-2xl mb-4">Your wishlist is empty</p>
            <Link
              to="/shop"
              className="inline-block font-body text-xs tracking-[0.2em] uppercase border border-foreground px-10 py-4 hover:bg-foreground hover:text-background transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {wishlistProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default WishlistPage;
