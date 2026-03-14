import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const ShopPage = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const saleParam = searchParams.get("sale");
  const searchParam = searchParams.get("search");

  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const allSizes = useMemo(() => {
    const s = new Set<string>();
    products.forEach((p) => p.sizes.forEach((sz) => s.add(sz)));
    return Array.from(s);
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (selectedSize !== "all" && !p.sizes.includes(selectedSize)) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      if (saleParam === "true" && !p.onSale) return false;
      if (searchParam && !p.name.toLowerCase().includes(searchParam.toLowerCase())) return false;
      return true;
    });
  }, [selectedCategory, selectedSize, priceRange, saleParam, searchParam]);

  // Sync URL category param
  useState(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
  });

  const categories = [
    { value: "all", label: "All" },
    { value: "women", label: "Women" },
    { value: "men", label: "Men" },
    { value: "kids", label: "Kids" },
    { value: "accessories", label: "Accessories" },
  ];

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl md:text-4xl tracking-wider">
            {saleParam ? "Sale" : searchParam ? `Results for "${searchParam}"` : "Shop"}
          </h1>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="lg:hidden font-body text-xs tracking-[0.15em] uppercase border border-foreground px-4 py-2"
          >
            Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Filters sidebar */}
          <aside className={`${filtersOpen ? "block" : "hidden"} lg:block w-full lg:w-56 shrink-0`}>
            <div className="sticky top-24 space-y-8">
              {/* Category */}
              <div>
                <h3 className="font-body text-xs tracking-[0.2em] uppercase mb-4">Category</h3>
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`text-left font-body text-sm py-1 transition-colors ${
                        selectedCategory === cat.value ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <h3 className="font-body text-xs tracking-[0.2em] uppercase mb-4">Size</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedSize("all")}
                    className={`font-body text-xs px-3 py-1.5 border transition-colors ${
                      selectedSize === "all" ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
                    }`}
                  >
                    All
                  </button>
                  {allSizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`font-body text-xs px-3 py-1.5 border transition-colors ${
                        selectedSize === s ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <h3 className="font-body text-xs tracking-[0.2em] uppercase mb-4">Price Range</h3>
                <div className="flex items-center gap-2 font-body text-sm">
                  <span>${priceRange[0]}</span>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="flex-1 accent-accent"
                  />
                  <span>${priceRange[1]}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            <p className="font-body text-sm text-muted-foreground mb-6">{filtered.length} products</p>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="font-display text-2xl mb-2">No products found</p>
                <p className="font-body text-sm text-muted-foreground">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ShopPage;
