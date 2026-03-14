import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, Minus, Plus } from "lucide-react";
import { products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <main className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl mb-4">Product not found</h1>
          <Link to="/shop" className="font-body text-sm underline">Back to shop</Link>
        </div>
      </main>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize);
    }
  };

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="font-body text-xs text-muted-foreground mb-8 tracking-wider">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-foreground">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image */}
          <div className="bg-secondary aspect-[3/4] overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Details */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="space-y-6">
              {product.onSale && (
                <span className="inline-block bg-accent text-accent-foreground font-body text-[10px] tracking-[0.15em] uppercase px-3 py-1">
                  Sale
                </span>
              )}
              <h1 className="font-display text-3xl md:text-4xl tracking-wider">{product.name}</h1>
              <div className="flex items-center gap-3">
                <span className="font-body text-xl">${product.price}</span>
                {product.originalPrice && (
                  <span className="font-body text-base text-muted-foreground line-through">${product.originalPrice}</span>
                )}
              </div>

              <p className="font-body text-sm leading-relaxed text-muted-foreground">{product.description}</p>

              {/* Size selection */}
              <div>
                <h3 className="font-body text-xs tracking-[0.2em] uppercase mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`font-body text-xs px-4 py-2.5 border transition-colors ${
                        selectedSize === s
                          ? "bg-foreground text-background border-foreground"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {!selectedSize && (
                  <p className="font-body text-xs text-muted-foreground mt-2">Please select a size</p>
                )}
              </div>

              {/* Quantity */}
              <div>
                <h3 className="font-body text-xs tracking-[0.2em] uppercase mb-3">Quantity</h3>
                <div className="inline-flex items-center border border-border">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-secondary transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="font-body text-sm w-12 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-secondary transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  className="flex-1 bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase py-4 hover:bg-accent transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="border border-foreground p-4 hover:bg-secondary transition-colors"
                >
                  <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-20 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-center mb-10 tracking-wider">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProductPage;
