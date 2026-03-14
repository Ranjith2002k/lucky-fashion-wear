import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group relative">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden bg-secondary aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover product-card-hover"
            loading="lazy"
          />
          {product.onSale && (
            <span className="absolute top-3 left-3 bg-accent text-accent-foreground font-body text-[10px] tracking-[0.15em] uppercase px-3 py-1">
              Sale
            </span>
          )}
          {/* Hover actions */}
          <div className="absolute bottom-0 left-0 right-0 p-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
            <button
              onClick={(e) => {
                e.preventDefault();
                addToCart(product, product.sizes[0]);
              }}
              className="flex-1 bg-primary text-primary-foreground font-body text-xs tracking-[0.1em] uppercase py-2.5 hover:bg-accent transition-colors"
            >
              Add to Cart
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(product.id);
              }}
              className="bg-background p-2.5 hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </Link>
      <div className="mt-3">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-body text-sm tracking-wide">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-body text-sm">${product.price}</span>
          {product.originalPrice && (
            <span className="font-body text-xs text-muted-foreground line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
