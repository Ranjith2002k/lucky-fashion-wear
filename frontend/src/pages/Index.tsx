import { Link } from "react-router-dom";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import heroBanner from "@/assets/hero-banner.jpg";
import categoryMen from "@/assets/category-men.jpg";
import categoryWomen from "@/assets/category-women.jpg";
import categoryKids from "@/assets/category-kids.jpg";
import saleBanner from "@/assets/sale-banner.jpg";

const HomePage = () => {
  const featured = products.filter((p) => p.featured);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={heroBanner} alt="New Collection" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="relative text-center text-primary-foreground z-10 slide-up">
          <p className="font-body text-xs tracking-[0.3em] uppercase mb-4 opacity-80">Spring / Summer 2026</p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-wider mb-6">New Collection</h1>
          <Link
            to="/shop"
            className="inline-block font-body text-xs tracking-[0.2em] uppercase border border-primary-foreground px-10 py-4 hover:bg-primary-foreground hover:text-primary transition-colors duration-300"
          >
            Discover Now
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 lg:px-8 py-20">
        <h2 className="font-display text-3xl md:text-4xl text-center mb-12 tracking-wider">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { img: categoryWomen, label: "Women", cat: "women" },
            { img: categoryMen, label: "Men", cat: "men" },
            { img: categoryKids, label: "Kids", cat: "kids" },
          ].map(({ img, label, cat }) => (
            <Link key={cat} to={`/shop?category=${cat}`} className="group relative overflow-hidden aspect-[3/4]">
              <img src={img} alt={label} className="w-full h-full object-cover product-card-hover" />
              <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-end justify-center pb-10">
                <span className="font-display text-2xl md:text-3xl text-primary-foreground tracking-widest">
                  {label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl text-center mb-12 tracking-wider">Featured Pieces</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-block font-body text-xs tracking-[0.2em] uppercase border border-foreground px-10 py-4 hover:bg-foreground hover:text-background transition-colors duration-300"
            >
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section className="relative h-80 md:h-96 flex items-center justify-center overflow-hidden">
        <img src={saleBanner} alt="Sale" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="relative text-center z-10 slide-up">
          <p className="font-body text-xs tracking-[0.3em] uppercase mb-3 text-primary-foreground opacity-80">Limited Time</p>
          <h2 className="font-display text-4xl md:text-6xl text-gold tracking-wider mb-6">Up to 40% Off</h2>
          <Link
            to="/shop?sale=true"
            className="inline-block font-body text-xs tracking-[0.2em] uppercase bg-accent text-accent-foreground px-10 py-4 hover:bg-gold-dark transition-colors duration-300"
          >
            Shop Sale
          </Link>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
