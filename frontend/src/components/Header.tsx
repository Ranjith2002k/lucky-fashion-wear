import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Heart, ShoppingBag, Menu, X, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, wishlist, searchQuery, setSearchQuery } = useStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  const isHome = location.pathname === "/";
  const headerBg = scrolled || !isHome ? "bg-background border-b border-border" : "bg-transparent";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2" aria-label="Menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Nav links - desktop */}
          <nav className="hidden lg:flex items-center gap-8 font-body text-xs tracking-[0.2em] uppercase">
            <Link to="/shop" className="hover:text-accent transition-colors">Shop</Link>
            <Link to="/shop?category=women" className="hover:text-accent transition-colors">Women</Link>
            <Link to="/shop?category=men" className="hover:text-accent transition-colors">Men</Link>
            <Link to="/shop?category=kids" className="hover:text-accent transition-colors">Kids</Link>
          </nav>

          {/* Logo */}
          <Link to="/" className="font-display text-xl lg:text-2xl tracking-wider">
            LUCK
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-1" aria-label="Search">
              <Search size={18} />
            </button>
            <Link to="/wishlist" className="p-1 relative hidden sm:block" aria-label="Wishlist">
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="p-1 relative" aria-label="Cart">
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/about" className="p-1 hidden sm:block" aria-label="Account">
              <User size={18} />
            </Link>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4 fade-in">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
                }
              }}
              className="w-full border-b border-foreground bg-transparent py-2 text-sm font-body outline-none placeholder:text-muted-foreground"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-background border-t border-border fade-in">
          <nav className="flex flex-col py-4 px-4 font-body text-sm tracking-[0.15em] uppercase">
            <Link to="/shop" className="py-3 border-b border-border">Shop All</Link>
            <Link to="/shop?category=women" className="py-3 border-b border-border">Women</Link>
            <Link to="/shop?category=men" className="py-3 border-b border-border">Men</Link>
            <Link to="/shop?category=kids" className="py-3 border-b border-border">Kids</Link>
            <Link to="/about" className="py-3 border-b border-border">About</Link>
            <Link to="/contact" className="py-3 border-b border-border">Contact</Link>
            <Link to="/wishlist" className="py-3">Wishlist</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
